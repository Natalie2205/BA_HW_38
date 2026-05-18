// ДЗ -------------------
// Створити таску для обробки коду js, з використанням плагіна webpack-stream

//    1 Отримаємо код js з src
//    2 Обробляємо код за допомогою webpack
//    3 Виплювуємо в dist
//    4 Оновлюємо за допомогою browserSync

import webpack from "webpack-stream";
import rename from "gulp-rename";

export const js = () => {
  return app.gulp
    .src(app.path.src.js)
    .pipe(
      webpack({
        mode: "production",
        devtool: "source-map",
        output: {
          filename: "main.js",
        },
      }),
    )
    .pipe(
      rename({
        extname: ".min.js",
      }),
    )
    .pipe(app.gulp.dest(app.path.build.js))
    .pipe(app.plugins.browserSync.stream());
};

