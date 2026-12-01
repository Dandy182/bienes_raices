import {src, dest, watch} from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import sourceMaps from 'gulp-sourcemaps';
import {format} from 'sharp';
import sharpResponsive from 'gulp-sharp-responsive';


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
    src(`${routes.img}/*.{jpg,png,svg}`)
        .pipe(sharpResponsive({
            formats: [
                { width: 1000, format: "webp" },
                { width: 1000, format: "avif" }
    ]
  }))
        .pipe(dest(`${routes.destination}/img`))
        done()
}


export function dev(){
    watch(`${routes.styles}`, compilarCss)
}

