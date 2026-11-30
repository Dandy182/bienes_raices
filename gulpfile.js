import {src, dest, watch} from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import sourceMaps from 'gulp-sourcemaps';
import webp from 'gulp-webp';
import avif from 'gulp-avif';
const sass = gulpSass(dartSass);

/* rutas */
const routes = {
    styles:'./src/scss/**/*.scss',
    destination:'./build',
    img:'./src/img/*'
}


export function compilarCss(done){
    src(routes.styles)
        .pipe(sourceMaps.init())
        .pipe(sass({style:'compressed'}).on('Error', sass.logError))
        .pipe(sourceMaps.write())
        .pipe(dest(`${routes.destination}css`))
        done()
}

export function imgWebp(done){
    src(routes.img, {encoding:false})
    .pipe(webp())
    .pipe(dest(`${routes.destination}/img`))
    done()
}

export function imgAvif(done){
    src("./src/img/*.{png, svg, jpg}")
    .pipe(avif())
    .pipe(dest('./build/img'))
    done()
}


export function dev(){
    watch(`${routes.styles}`, compilarCss)
}

