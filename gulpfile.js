import {src, dest, watch, parallel} from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import sourceMaps from 'gulp-sourcemaps';
import webp from 'gulp-webp';
import gulpavif from 'gulp-avif';

const sass = gulpSass(dartSass);

/* rutas */
const routes = {
    styles:'./src/scss/**/*.scss',
    destination:'./build',
    img:'./src/img'
}


export function compilarCss(done){
    src(routes.styles)
        .pipe(sourceMaps.init())
        .pipe(sass({style:'compressed'}).on('Error', sass.logError))
        .pipe(sourceMaps.write())
        .pipe(dest(`${routes.destination}css`))
        done()
}

export function imgConvert(done){
    src('./src/img/*.{jpg, png, svg}')
        .pipe(webp())
        .pipe(dest('./build/img'))
    done()
}

export function imgAvif(done){
     src('./src/img/*.{jpg, png, svg}')
        .pipe(gulpavif({quality:80}))
        .pipe(dest('./build/img'))
        done()
}


export function dev(){
    watch(`${routes.styles}`, compilarCss)
}

exports.default = parallel(imgConvert, imgAvif)