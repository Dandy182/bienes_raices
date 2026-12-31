//*librerias de nodejs
import path from 'path';
import fs from 'fs';
import {glob} from 'glob';
import sharp from 'sharp';

//*librerías de gulp
import {src, dest, watch, series} from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import sourceMaps from 'gulp-sourcemaps';
import webp from 'gulp-webp';
import terser from 'gulp-terser';

const sass = gulpSass(dartSass);

/* rutas */
const routes = {
    styles:'./src/scss/**/*.scss',
    destination:'./build',
    js:'./src/js',
    img:'./src/img'
}


export function compilarCss(done){
    src(routes.styles)
        .pipe(sourceMaps.init())
        .pipe(sass({style:'compressed'}).on('Error', sass.logError))
        .pipe(sourceMaps.write())
        .pipe(dest(`${routes.destination}/css`))
        done()
}

export function imgConvert(done){
    src('./src/img/*.{jpg, png, svg}')
        .pipe(webp())
        .pipe(dest('./build/img'))
    done()
}


/* conversión de imagenes con sharp, no usar gulp, sino nodejs*/
//*thumnails
export async function crop(done) {
    const inputFolder = './src/img/'
    const outputFolder = './src/img/gallery/thumb';
    const width = 250;
    const height = 180;
    if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder, { recursive: true })
    }
    const images = fs.readdirSync(inputFolder).filter(file => {
        return /\.(jpg)$/i.test(path.extname(file));
    });
    try {
        images.forEach(file => {
            const inputFile = path.join(inputFolder, file)
            const outputFile = path.join(outputFolder, file)
            sharp(inputFile) 
                .resize(width, height, {
                    position: 'centre'
                })
                .toFile(outputFile)
        });

        done()
    } catch (error) {
        console.log(error)
    }
}

//tratamiento de imagenes a avif y webp con node
export async function imagenes(done) {
    const srcDir = './src/img';
    const buildDir = './build/img';
    const images =  await glob('n./src/img/**/*{jpg,png}')

    images.forEach(file => {
        const relativePath = path.relative(srcDir, path.dirname(file));
        const outputSubDir = path.join(buildDir, relativePath);
        procesarImagenes(file, outputSubDir);
    });
    done();
}

function procesarImagenes(file, outputSubDir) {
    if (!fs.existsSync(outputSubDir)) {
        fs.mkdirSync(outputSubDir, { recursive: true })
    }
    const baseName = path.basename(file, path.extname(file))
    const extName = path.extname(file)
    const outputFile = path.join(outputSubDir, `${baseName}${extName}`)
    const outputFileWebp = path.join(outputSubDir, `${baseName}.webp`)
     const outputFileAvif = path.join(outputSubDir, `${baseName}.avif`)

    const options = { quality: 80 }
    sharp(file).jpeg(options).toFile(outputFile)
    sharp(file).webp(options).toFile(outputFileWebp)
    sharp(file).avif(options).toFile(outputFileAvif);
}

/* fin de conversión de imagenes */

export function jsConvert(done){
    src(`${routes.js}/*.js`)
        .pipe(sourceMaps.init())
        .pipe(terser())
        .pipe(sourceMaps.write('./'))
        .pipe(dest(`${routes.destination}/js`))
        done()
}

export function dev(){
    watch(`${routes.styles}`, compilarCss),
    watch(`${routes.js}`, jsConvert)
}

export default series(crop, imagenes, dev)
