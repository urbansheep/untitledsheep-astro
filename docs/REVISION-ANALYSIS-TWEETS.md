# Revision Analysis: Tweet Transformations

Found 151 potential issues out of 711 changed posts.

## src/content/blog/11341382.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>А ластфм, конечно, правильно называть ПОСЛУШНОЙ..." New: "А ластфм, конечно, правильно называть ПОСЛУШНОЙ СП..."

```diff
diff --git a/src/content/blog/11341382.md b/src/content/blog/11341382.md
index 526f1cd..9b08012 100644
--- a/src/content/blog/11341382.md
+++ b/src/content/blog/11341382.md
@@ -4,7 +4,9 @@ form: regular
 date: 2007-09-11 00:47:43
 tumblr: "https://untitled.urbansheep.com/post/11341382"
 title:
+tags:
+    - твиты
 ---
 
-<p>А ластфм, конечно, правильно называть ПОСЛУШНОЙ СПИСОК, но это мы организуем, когда будем перерисовывать юзеринфо в жж. (via <a href="http://twitter.com/urbansheep/statuses/259749962">00:47</a>)</p>
 
+<p>А ластфм, конечно, правильно называть ПОСЛУШНОЙ СПИСОК, но это мы организуем, когда будем перерисовывать юзеринфо в жж.  <a href="http://twitter.com/urbansheep/statuses/259749962">☭</a></p>

```

## src/content/blog/16063049.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Вся ваша блядь советская «блогосфера» — бесполе..." New: "Вся ваша блядь советская «блогосфера» — бесполезны..."

```diff
diff --git a/src/content/blog/16063049.md b/src/content/blog/16063049.md
index 5acda05..f830d85 100644
--- a/src/content/blog/16063049.md
+++ b/src/content/blog/16063049.md
@@ -4,7 +4,9 @@ form: regular
 date: 2007-10-18 10:42:55
 tumblr: "https://untitled.urbansheep.com/post/16063049"
 title:
+tags:
+    - твиты
 ---
 
-<p>Вся ваша блядь советская «блогосфера» — бесполезный треш. Кучка как бы блогеров, недодизайнеров, типа-сео, замкнутых ни на чём. Пфффшшссс. (via <a href="http://twitter.com/urbansheep/statuses/344392882">Twitter / urbansheep</a>)</p>
 
+<p>Вся ваша блядь советская «блогосфера» — бесполезный треш. Кучка как бы блогеров, недодизайнеров, типа-сео, замкнутых ни на чём. Пфффшшссс.  <a href="http://twitter.com/urbansheep/statuses/344392882">☭</a></p>

```

## src/content/blog/16746444.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Над окном маршрутки карта района. И десять печа..." New: "Над окном маршрутки карта района. И десять печатей..."

```diff
diff --git a/src/content/blog/16746444.md b/src/content/blog/16746444.md
index 1d0f21b..771baf0 100644
--- a/src/content/blog/16746444.md
+++ b/src/content/blog/16746444.md
@@ -6,9 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/16746444"
 title:
 tags:
     - твиты
-    - микроменеджмент
-
 ---
 
-<p>Над окном маршрутки карта района. И десять печатей, из них восемь - с резолюциями &lsquo;согласовано&rsquo;. Сочувствие переполняет меня. (via <a href="http://twitter.com/urbansheep/statuses/356550292">Twitter / urbansheep</a>)</p>
 
+<p>Над окном маршрутки карта района. И десять печатей, из них восемь - с резолюциями &lsquo;согласовано&rsquo;. Сочувствие переполняет меня.  <a href="http://twitter.com/urbansheep/statuses/356550292">¶</a></p>

```

## src/content/blog/1840237.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>(Медуза, овца и allileja гуляли полдня по город..." New: "(Медуза, овца и allileja гуляли полдня по городу, ..."

```diff
diff --git a/src/content/blog/1840237.md b/src/content/blog/1840237.md
index 7f4ebc6..be539d4 100644
--- a/src/content/blog/1840237.md
+++ b/src/content/blog/1840237.md
@@ -6,12 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/1840237"
 title:
 tags:
     - твиты
-    - Медуза
-    - Ушки
-
 ---
 
-<p>(Медуза, овца и allileja гуляли полдня по городу, так и не попав под дождь)</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/61811862">Twitter / urbansheep</a>)</p>
 
+<p>(Медуза, овца и allileja гуляли полдня по городу, так и не попав под дождь)</p> <p> <a href="http://twitter.com/urbansheep/statuses/61811862">¶</a></p>

```

## src/content/blog/18937243.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Я у себя очень-очень хорошая (усталая мантра) Я..." New: "Хвалить! Ценить!..."

```diff
diff --git a/src/content/blog/18937243.md b/src/content/blog/18937243.md
index c6545c7..b3a176d 100644
--- a/src/content/blog/18937243.md
+++ b/src/content/blog/18937243.md
@@ -1,13 +1,12 @@
 ---
 id: 18937243
-form: link
+form: regular
 date: 2007-11-10 02:33:00
 tumblr: "https://untitled.urbansheep.com/post/18937243"
-title: "Хвалить! Ценить!"
-linkurl: http://twitter.com/urbansheep/statuses/401805712
+title:
 tags:
     - твиты
-    - мантры
-
 ---
-<p>Я у себя очень-очень хорошая&hellip; (усталая мантра) Я даже лучше <a href="http://untitled.urbansheep.ru/post/98448258">оранжевого крокодильчика</a>.</p>
+
+
+<p>Хвалить! Ценить! <a href="http://twitter.com/urbansheep/statuses/401805712">🐠</a></p>

```

## src/content/blog/19097615.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Надо сделать беджик «Овца — это ваша личная пти..." New: "405915142..."

```diff
diff --git a/src/content/blog/19097615.md b/src/content/blog/19097615.md
index 16a5c63..3da76a1 100644
--- a/src/content/blog/19097615.md
+++ b/src/content/blog/19097615.md
@@ -1,13 +1,12 @@
 ---
 id: 19097615
-form: link
+form: regular
 date: 2007-11-11 23:18:00
 tumblr: "https://untitled.urbansheep.com/post/19097615"
-title: "405915142"
-linkurl: http://twitter.com/urbansheep/statuses/405915142
+title:
 tags:
     - твиты
-    - про овцу
-
 ---
-<p>Надо сделать беджик «Овца — это ваша личная птица Обломинго, с которой у вас всё не получится». Слишком правда, чтобы быть смешным.</p>
+
+
+<p>405915142 <a href="http://twitter.com/urbansheep/statuses/405915142">🐠</a></p>

```

## src/content/blog/19309900.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/19309900.md b/src/content/blog/19309900.md
index 902b107..594df30 100644
--- a/src/content/blog/19309900.md
+++ b/src/content/blog/19309900.md
@@ -1,15 +1,12 @@
 ---
 id: 19309900
-form: link
+form: regular
 date: 2007-11-13 19:13:00
 tumblr: "https://untitled.urbansheep.com/post/19309900"
-title: "410849332"
-linkurl: http://twitter.com/urbansheep/statuses/410849332
+title:
 tags:
-    - диалоги
     - твиты
-    - мой домашний башорг
-
 ---
-<p>—&nbsp;Напомни, whois Леха Андреев.</p>
-<p>—&nbsp;fuga.ru, «2048», главред вебпланеты, считает, что лего отупляет, и что юзабилити&nbsp;— наука вроде астрологии.</p>
+
+
+<p>410849332 <a href="http://twitter.com/urbansheep/statuses/410849332">🐠</a></p>

```

## src/content/blog/1983084.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>@moedusa: это не чат, балбес, это multipurpose ..." New: "@moedusa: это не чат, балбес, это multipurpose med..."

```diff
diff --git a/src/content/blog/1983084.md b/src/content/blog/1983084.md
index 47e9f1a..62e8ff8 100644
--- a/src/content/blog/1983084.md
+++ b/src/content/blog/1983084.md
@@ -6,10 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/1983084"
 title:
 tags:
     - твиты
-
 ---
 
-<p>@moedusa: это не чат, балбес, это multipurpose media. Хотя и под чат тоже можно, только глупо.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/65847312">Twitter / urbansheep</a>)</p>
 
+<p>@moedusa: это не чат, балбес, это multipurpose media. Хотя и под чат тоже можно, только глупо.</p> <p> <a href="http://twitter.com/urbansheep/statuses/65847312">¶</a></p>

```

## src/content/blog/19857874.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Интересно, фильтры парни из тамблера запустили ..." New: "Фильтры в тамблере..."

```diff
diff --git a/src/content/blog/19857874.md b/src/content/blog/19857874.md
index 6f3075b..c5797ba 100644
--- a/src/content/blog/19857874.md
+++ b/src/content/blog/19857874.md
@@ -1,13 +1,12 @@
 ---
 id: 19857874
-form: link
+form: regular
 date: 2007-11-20 19:52:00
 tumblr: "https://untitled.urbansheep.com/post/19857874"
-title: "Фильтры в тамблере"
-linkurl: http://twitter.com/urbansheep/statuses/429874502
+title:
 tags:
     - твиты
-    - tumblr
-
 ---
-<p>Интересно, фильтры парни из тамблера запустили без всякого анонса: <a href="http://b23.ru/e8t">http://b23.ru/e8t</a>. Что и где они ещё изменили, спрашивается?</p>
+
+
+<p>Фильтры в тамблере <a href="http://twitter.com/urbansheep/statuses/429874502">🐠</a></p>

```

## src/content/blog/19900498.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>За полтора дня короткая книга рассказов «Все бо..." New: "431471222..."

```diff
diff --git a/src/content/blog/19900498.md b/src/content/blog/19900498.md
index 797a119..673f29c 100644
--- a/src/content/blog/19900498.md
+++ b/src/content/blog/19900498.md
@@ -1,13 +1,12 @@
 ---
 id: 19900498
-form: link
+form: regular
 date: 2007-11-21 09:31:00
 tumblr: "https://untitled.urbansheep.com/post/19900498"
-title: "431471222"
-linkurl: http://twitter.com/urbansheep/statuses/431471222
+title:
 tags:
-    - Харуки Мураками
     - твиты
-
 ---
-<p>За полтора дня короткая книга рассказов «Все божьи дети могут танцевать» улетела со свистом. Теперь вот «Призраки Лексингтона».</p>
+
+
+<p>431471222 <a href="http://twitter.com/urbansheep/statuses/431471222">🐠</a></p>

```

## src/content/blog/19900500.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Почитав Мураками, писать самому уже совсем не х..." New: "431469312..."

```diff
diff --git a/src/content/blog/19900500.md b/src/content/blog/19900500.md
index fe7fe1c..533a1c2 100644
--- a/src/content/blog/19900500.md
+++ b/src/content/blog/19900500.md
@@ -1,13 +1,12 @@
 ---
 id: 19900500
-form: link
+form: regular
 date: 2007-11-21 09:30:00
 tumblr: "https://untitled.urbansheep.com/post/19900500"
-title: "431469312"
-linkurl: http://twitter.com/urbansheep/statuses/431469312
+title:
 tags:
-    - Харуки Мураками
     - твиты
-
 ---
-<p>Почитав Мураками, писать самому уже совсем не хочется. Вообще. Потому что даже не понимаю, where&rsquo;s the magic, как достигается такой эффект.</p>
+
+
+<p>431469312 <a href="http://twitter.com/urbansheep/statuses/431469312">🐠</a></p>

```

## src/content/blog/20132251.md
**Issue:** ARTIFACT: 'urbansheep/' prefix remains in body.

```diff
diff --git a/src/content/blog/20132251.md b/src/content/blog/20132251.md
index d557253..9917cc0 100644
--- a/src/content/blog/20132251.md
+++ b/src/content/blog/20132251.md
@@ -1,12 +1,12 @@
 ---
 id: 20132251
-form: link
+form: regular
 date: 2007-11-25 05:31:00
 tumblr: "https://untitled.urbansheep.com/post/20132251"
-title: "urbansheep/440974572"
-linkurl: http://twitter.com/urbansheep/statuses/440974572
+title:
 tags:
     - твиты
-
 ---
-<p>О, два часа ночи, @shane_tracey начал записывать в твиттер цитаты откуда-то.</p>
+
+
+<p>urbansheep/440974572 <a href="http://twitter.com/urbansheep/statuses/440974572">🐠</a></p>

```

## src/content/blog/20181344.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/20181344.md b/src/content/blog/20181344.md
index b9d4373..a469cb2 100644
--- a/src/content/blog/20181344.md
+++ b/src/content/blog/20181344.md
@@ -1,15 +1,12 @@
 ---
 id: 20181344
-form: link
+form: regular
 date: 2007-11-25 21:31:00
 tumblr: "https://untitled.urbansheep.com/post/20181344"
-title: "Тушь"
-linkurl: http://twitter.com/urbansheep/statuses/442941582
+title:
 tags:
     - твиты
-    - про девочек
-
 ---
-<p>Ветер в голове. В 2 дня плотно-плотно упаковано немыслимое количество счастья.</p>
 
-<p>Потекшая тушь ещё больше добавляет светлым глазам контраста.</p>
+
+<p>Тушь <a href="http://twitter.com/urbansheep/statuses/442941582">🐠</a></p>

```

## src/content/blog/20304552.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/20304552.md b/src/content/blog/20304552.md
index d190c49..4152b21 100644
--- a/src/content/blog/20304552.md
+++ b/src/content/blog/20304552.md
@@ -1,18 +1,12 @@
 ---
 id: 20304552
-form: link
+form: regular
 date: 2007-11-27 16:00:00
 tumblr: "https://untitled.urbansheep.com/post/20304552"
-title: "448178972"
-linkurl: http://twitter.com/urbansheep/statuses/448178972
+title:
 tags:
-    - letmeshowyou
-    - мизантропия
     - твиты
-    - цитаты
-    - House MD
-
 ---
-<p>“So let&rsquo;s get to the point. You don&rsquo;t like me. I&rsquo;m pretty sure I&rsquo;m not gonna like you. It&rsquo;s nothing personal, I don&rsquo;t like anybody.”</p>
 
-<p>(S1E14)</p>
+
+<p>448178972 <a href="http://twitter.com/urbansheep/statuses/448178972">🐠</a></p>

```

## src/content/blog/20313224.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/20313224.md b/src/content/blog/20313224.md
index 19e7282..5a343af 100644
--- a/src/content/blog/20313224.md
+++ b/src/content/blog/20313224.md
@@ -1,15 +1,12 @@
 ---
 id: 20313224
-form: link
+form: regular
 date: 2007-11-27 17:20:00
 tumblr: "https://untitled.urbansheep.com/post/20313224"
-title: "448574132"
-linkurl: http://twitter.com/urbansheep/statuses/448574132
+title:
 tags:
     - твиты
-    - letmeshowyou
-
 ---
-<p>Отличное определение — «тоже про врачей»!</p>
 
-<p>«— X-Files достойные! — Я «Вавилон 5» зато смотрю, там тоже про инопланетян».</p>
+
+<p>448574132 <a href="http://twitter.com/urbansheep/statuses/448574132">🐠</a></p>

```

## src/content/blog/20313225.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>«Жалко времени на просмотр сериалов» в современ..." New: "448520692..."

```diff
diff --git a/src/content/blog/20313225.md b/src/content/blog/20313225.md
index 598b357..cb908c4 100644
--- a/src/content/blog/20313225.md
+++ b/src/content/blog/20313225.md
@@ -1,13 +1,12 @@
 ---
 id: 20313225
-form: link
+form: regular
 date: 2007-11-27 17:01:00
 tumblr: "https://untitled.urbansheep.com/post/20313225"
-title: "448520692"
-linkurl: http://twitter.com/urbansheep/statuses/448520692
+title:
 tags:
     - твиты
-    - letmeshowyou
-
 ---
-<p>«Жалко времени на просмотр сериалов» в современном мире всё чаще начинает звучать как «вашего тупого Достоевсково не читал и не буду». Ну-ну.</p>
+
+
+<p>448520692 <a href="http://twitter.com/urbansheep/statuses/448520692">🐠</a></p>

```

## src/content/blog/20447516.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Бывает мизантропия как слабость, и мизантропия ..." New: "Две мизантропии..."

```diff
diff --git a/src/content/blog/20447516.md b/src/content/blog/20447516.md
index abeb6cd..427afe4 100644
--- a/src/content/blog/20447516.md
+++ b/src/content/blog/20447516.md
@@ -1,15 +1,12 @@
 ---
 id: 20447516
-form: link
+form: regular
 date: 2007-11-29 15:25:00
 tumblr: "https://untitled.urbansheep.com/post/20447516"
-title: "Две мизантропии"
-linkurl: http://twitter.com/urbansheep/statuses/453789892
+title:
 tags:
-    - мизантропия
-    - про себя
-    - цитаты
     - твиты
-
 ---
-<p>Бывает мизантропия как слабость, и мизантропия как черта характера. Вот второе&nbsp;— perfectly natural. Первое&nbsp;— знак депрессии и расслабления.</p>
+
+
+<p>Две мизантропии <a href="http://twitter.com/urbansheep/statuses/453789892">🐠</a></p>

```

## src/content/blog/20606050.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>«Ласковый медик нескольких толстяков пасет». Оф..." New: "Не промочи ноги и не сдохни..."

```diff
diff --git a/src/content/blog/20606050.md b/src/content/blog/20606050.md
index c10ad81..857f39f 100644
--- a/src/content/blog/20606050.md
+++ b/src/content/blog/20606050.md
@@ -1,14 +1,12 @@
 ---
 id: 20606050
-form: link
+form: regular
 date: 2007-12-01 19:24:00
 tumblr: "https://untitled.urbansheep.com/post/20606050"
-title: "Не промочи ноги и не сдохни"
-linkurl: http://twitter.com/urbansheep/statuses/460219022
+title:
 tags:
-    - цитаты
-    - Team Fortress 2
-    - вся жизнь игра
-
+    - твиты
 ---
-<p>«Ласковый медик нескольких толстяков пасет». Офигенно, мой медик — в топе с 95 фрагами&hellip;</p>
+
+
+<p>Не промочи ноги и не сдохни <a href="http://twitter.com/urbansheep/statuses/460219022">🐠</a></p>

```

## src/content/blog/20745791.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Посчитали тут друзей, с которыми можно встретит..." New: "465938622..."

```diff
diff --git a/src/content/blog/20745791.md b/src/content/blog/20745791.md
index b7976d6..40b3514 100644
--- a/src/content/blog/20745791.md
+++ b/src/content/blog/20745791.md
@@ -1,13 +1,12 @@
 ---
 id: 20745791
-form: link
+form: regular
 date: 2007-12-03 18:11:00
 tumblr: "https://untitled.urbansheep.com/post/20745791"
-title: "465938622"
-linkurl: http://twitter.com/urbansheep/statuses/465938622
+title:
 tags:
     - твиты
-    - будни аутиста
-
 ---
-<p>Посчитали тут друзей, с которыми можно встретиться и выпить на кухне. Ну, учитывая, что я не пью, социопат и т.д. Правильный ответ — никого.</p>
+
+
+<p>465938622 <a href="http://twitter.com/urbansheep/statuses/465938622">🐠</a></p>

```

## src/content/blog/20751536.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Пока торрент дотаскивает 2-й сезон House MD, в ..." New: "466061212..."

```diff
diff --git a/src/content/blog/20751536.md b/src/content/blog/20751536.md
index f953614..fddf5da 100644
--- a/src/content/blog/20751536.md
+++ b/src/content/blog/20751536.md
@@ -1,14 +1,12 @@
 ---
 id: 20751536
-form: link
+form: regular
 date: 2007-12-04 00:59:00
 tumblr: "https://untitled.urbansheep.com/post/20751536"
-title: "466061212"
-linkurl: http://twitter.com/urbansheep/statuses/466061212
+title:
 tags:
     - твиты
-    - "24"
-    - House MD
-
 ---
-<p>Пока торрент дотаскивает 2-й сезон House MD, в плеер упакованы несколько серий 2-го сезона 24.</p>
+
+
+<p>466061212 <a href="http://twitter.com/urbansheep/statuses/466061212">🐠</a></p>

```

## src/content/blog/20811337.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Из-за того, что в жж очень криво реализована за..." New: "467817542..."

```diff
diff --git a/src/content/blog/20811337.md b/src/content/blog/20811337.md
index 98d8a04..b5c2150 100644
--- a/src/content/blog/20811337.md
+++ b/src/content/blog/20811337.md
@@ -1,12 +1,12 @@
 ---
 id: 20811337
-form: link
+form: regular
 date: 2007-12-04 16:56:00
 tumblr: "https://untitled.urbansheep.com/post/20811337"
-title: "467817542"
-linkurl: http://twitter.com/urbansheep/statuses/467817542
+title:
 tags:
     - твиты
-
 ---
-<p>Из-за того, что в жж очень криво реализована защита от эдалт-контента, пришлось соврать и сказать, что у меня no adult concepts. Враньё же&hellip;</p>
+
+
+<p>467817542 <a href="http://twitter.com/urbansheep/statuses/467817542">🐠</a></p>

```

## src/content/blog/20905632.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Разработка на лету сложна тем, что мы-то сменил..." New: "Проектировщики и разработчики..."

```diff
diff --git a/src/content/blog/20905632.md b/src/content/blog/20905632.md
index c18e9ba..43ae3c2 100644
--- a/src/content/blog/20905632.md
+++ b/src/content/blog/20905632.md
@@ -1,14 +1,12 @@
 ---
 id: 20905632
-form: link
+form: regular
 date: 2007-12-06 01:25:00
 tumblr: "https://untitled.urbansheep.com/post/20905632"
-title: "Проектировщики и разработчики"
-linkurl: http://twitter.com/urbansheep/statuses/472559192
+title:
 tags:
-    - про работу
-    - про общение
     - твиты
-
 ---
-<p>Разработка на лету сложна тем, что мы-то сменили решение на другое, а потом откатились обратно — но разработчики уже реализовали это другое. <a href="http://twitter.com/urbansheep/statuses/472559192">¶</a></p>
+
+
+<p>Проектировщики и разработчики <a href="http://twitter.com/urbansheep/statuses/472559192">🐠</a></p>

```

## src/content/blog/20945758.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/20945758.md b/src/content/blog/20945758.md
index 8e62101..8a04775 100644
--- a/src/content/blog/20945758.md
+++ b/src/content/blog/20945758.md
@@ -1,16 +1,12 @@
 ---
 id: 20945758
-form: link
+form: regular
 date: 2007-12-06 14:50:00
 tumblr: "https://untitled.urbansheep.com/post/20945758"
-title: "474266232"
-linkurl: http://twitter.com/urbansheep/statuses/474266232
+title:
 tags:
-    - letmeshowyou
     - твиты
-    - "24"
-
 ---
-<p>Досмотрели 2-й сезон 24 ночью. Поучительная жесть, очень понра.</p>
 
-<p>Теперь Californication! Дэвид Духовны ждёт!</p>
+
+<p>474266232 <a href="http://twitter.com/urbansheep/statuses/474266232">🐠</a></p>

```

## src/content/blog/20957074.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Пилотная серия Californication не вставила. Бу...." New: "474708252..."

```diff
diff --git a/src/content/blog/20957074.md b/src/content/blog/20957074.md
index 12aaba5..7d3611b 100644
--- a/src/content/blog/20957074.md
+++ b/src/content/blog/20957074.md
@@ -1,13 +1,12 @@
 ---
 id: 20957074
-form: link
+form: regular
 date: 2007-12-06 18:48:00
 tumblr: "https://untitled.urbansheep.com/post/20957074"
-title: "474708252"
-linkurl: http://twitter.com/urbansheep/statuses/474708252
+title:
 tags:
     - твиты
-    - letmeshowyou
-
 ---
-<p>Пилотная серия Californication не вставила. Бу.</p>
+
+
+<p>474708252 <a href="http://twitter.com/urbansheep/statuses/474708252">🐠</a></p>

```

## src/content/blog/20997701.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Овцы засыпают, свернувшись калачиком на левом б..." New: "Сонные овцы..."

```diff
diff --git a/src/content/blog/20997701.md b/src/content/blog/20997701.md
index a5f8699..05ba1fa 100644
--- a/src/content/blog/20997701.md
+++ b/src/content/blog/20997701.md
@@ -1,13 +1,12 @@
 ---
 id: 20997701
-form: link
+form: regular
 date: 2007-12-06 23:11:00
 tumblr: "https://untitled.urbansheep.com/post/20997701"
-title: "Сонные овцы"
-linkurl: http://twitter.com/urbansheep/statuses/476296262
+title:
 tags:
-    - про овцу
     - твиты
-
 ---
-<p>Овцы засыпают, свернувшись калачиком на левом боку. Хочешь сонного сопения в ухо - ложись слева. Или грейся об спину. Так тоже весело.</p>
+
+
+<p>Сонные овцы <a href="http://twitter.com/urbansheep/statuses/476296262">🐠</a></p>

```

## src/content/blog/21054389.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>..." New: "478876922..."

```diff
diff --git a/src/content/blog/21054389.md b/src/content/blog/21054389.md
index 579e645..144c911 100644
--- a/src/content/blog/21054389.md
+++ b/src/content/blog/21054389.md
@@ -1,13 +1,12 @@
 ---
 id: 21054389
-form: link
+form: regular
 date: 2007-12-08 00:29:00
 tumblr: "https://untitled.urbansheep.com/post/21054389"
-title: "478876922"
-linkurl: http://twitter.com/urbansheep/statuses/478876922
+title:
 tags:
-    - ссылки
     - твиты
-
 ---
-<p><a href="http://ffffound.com/home/urbansheep/found/">http://ffffound.com/home/urbansheep/found/</a></p>
+
+
+<p>478876922 <a href="http://twitter.com/urbansheep/statuses/478876922">🐠</a></p>

```

## src/content/blog/21219563.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>До:..." New: "С помощью stylish твиттер превратился в идеальный ..."

```diff
diff --git a/src/content/blog/21219563.md b/src/content/blog/21219563.md
index 9410c25..1613636 100644
--- a/src/content/blog/21219563.md
+++ b/src/content/blog/21219563.md
@@ -1,9 +1,12 @@
 ---
 id: 21219563
-form: link
+form: regular
 date: 2007-12-10 13:57:00
 tumblr: "https://untitled.urbansheep.com/post/21219563"
-title: "urbansheep: С помощью stylish твиттер превратился в идеальный интерфейс. Одно поле. Одна кнопка. И всё."
-linkurl: http://twitter.com/urbansheep/statuses/486284772
+title:
+tags:
+    - твиты
 ---
-<p>До: <a href="http://b23.ru/et4">http://b23.ru/et4</a> и после: <a href="http://b23.ru/ett">http://b23.ru/ett</a></p>
+
+
+<p>С помощью stylish твиттер превратился в идеальный интерфейс. Одно поле. Одна кнопка. И всё. <a href="http://twitter.com/urbansheep/statuses/486284772">🐠</a></p>

```

## src/content/blog/21290052.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>«Хочешь помочь овце стать лучше — заставь её сд..." New: "Сделать овцу лучше..."

```diff
diff --git a/src/content/blog/21290052.md b/src/content/blog/21290052.md
index e923d13..314d998 100644
--- a/src/content/blog/21290052.md
+++ b/src/content/blog/21290052.md
@@ -1,13 +1,12 @@
 ---
 id: 21290052
-form: link
+form: regular
 date: 2007-12-11 08:10:00
 tumblr: "https://untitled.urbansheep.com/post/21290052"
-title: "Сделать овцу лучше"
-linkurl: http://twitter.com/urbansheep/statuses/489164822
+title:
 tags:
-    - про овцу
     - твиты
-
 ---
-<p>«Хочешь помочь овце стать лучше — заставь её сделать свою работу. Но не делай работу за неё!» Трюк именно в этом «заставить сделать».</p>
+
+
+<p>Сделать овцу лучше <a href="http://twitter.com/urbansheep/statuses/489164822">🐠</a></p>

```

## src/content/blog/22009841.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Встала в 0730. Пришлось лечь в полночь, перед э..." New: "516642302..."

```diff
diff --git a/src/content/blog/22009841.md b/src/content/blog/22009841.md
index 2281781..41ec318 100644
--- a/src/content/blog/22009841.md
+++ b/src/content/blog/22009841.md
@@ -1,9 +1,12 @@
 ---
 id: 22009841
-form: link
+form: regular
 date: 2007-12-20 11:47:00
 tumblr: "https://untitled.urbansheep.com/post/22009841"
-title: "516642302"
-linkurl: http://twitter.com/urbansheep/statuses/516642302
+title:
+tags:
+    - твиты
 ---
-<p>Встала в 0730. Пришлось лечь в полночь, перед этим употребив банку редбулла и прозасыпав полчаса вместо 5-7 минут, как обычно. Но 0730!</p>
+
+
+<p>516642302 <a href="http://twitter.com/urbansheep/statuses/516642302">🐠</a></p>

```

## src/content/blog/22039855.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Из интересного, скажем, вот: рисуют Мону Лизу в..." New: "517868922..."

```diff
diff --git a/src/content/blog/22039855.md b/src/content/blog/22039855.md
index f0c1a35..0e76041 100644
--- a/src/content/blog/22039855.md
+++ b/src/content/blog/22039855.md
@@ -1,9 +1,12 @@
 ---
 id: 22039855
-form: link
+form: regular
 date: 2007-12-20 21:24:00
 tumblr: "https://untitled.urbansheep.com/post/22039855"
-title: "517868922"
-linkurl: http://twitter.com/urbansheep/statuses/517868922
+title:
+tags:
+    - твиты
 ---
-<p>Из интересного, скажем, вот: рисуют Мону Лизу в MS Paint, <a href="http://b23.ru/cp3">http://b23.ru/cp3</a> К вопросу о том, что мешает плохому танцору&hellip;</p>
+
+
+<p>517868922 <a href="http://twitter.com/urbansheep/statuses/517868922">🐠</a></p>

```

## src/content/blog/22039859.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Смысл, конечно, в том, чтобы научиться писать и..." New: "517826772..."

```diff
diff --git a/src/content/blog/22039859.md b/src/content/blog/22039859.md
index c03f185..d48c669 100644
--- a/src/content/blog/22039859.md
+++ b/src/content/blog/22039859.md
@@ -1,9 +1,12 @@
 ---
 id: 22039859
-form: link
+form: regular
 date: 2007-12-20 21:10:00
 tumblr: "https://untitled.urbansheep.com/post/22039859"
-title: "517826772"
-linkurl: http://twitter.com/urbansheep/statuses/517826772
+title:
+tags:
+    - твиты
 ---
-<p>Смысл, конечно, в том, чтобы научиться писать интересные вещи не только по желанию, но и по заказу. Оказывается, их правда готовы покупать.</p>
+
+
+<p>517826772 <a href="http://twitter.com/urbansheep/statuses/517826772">🐠</a></p>

```

## src/content/blog/22039863.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Одна статья, четыре разных черновика, и зам.гл...." New: "517809492..."

```diff
diff --git a/src/content/blog/22039863.md b/src/content/blog/22039863.md
index 4aecfa1..2113bc7 100644
--- a/src/content/blog/22039863.md
+++ b/src/content/blog/22039863.md
@@ -1,9 +1,12 @@
 ---
 id: 22039863
-form: link
+form: regular
 date: 2007-12-20 21:04:00
 tumblr: "https://untitled.urbansheep.com/post/22039863"
-title: "517809492"
-linkurl: http://twitter.com/urbansheep/statuses/517809492
+title:
+tags:
+    - твиты
 ---
-<p>Одна статья, четыре разных черновика, и зам.гл.ред местного журнала, гоняющийся за мной с топором. Вспоминается некто Слонский&hellip;</p>
+
+
+<p>517809492 <a href="http://twitter.com/urbansheep/statuses/517809492">🐠</a></p>

```

## src/content/blog/22054570.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Пост и картинки про систему рекомендаций в Афиш..." New: "518480512..."

```diff
diff --git a/src/content/blog/22054570.md b/src/content/blog/22054570.md
index 47b0031..0838803 100644
--- a/src/content/blog/22054570.md
+++ b/src/content/blog/22054570.md
@@ -1,9 +1,12 @@
 ---
 id: 22054570
-form: link
+form: regular
 date: 2007-12-21 00:42:00
 tumblr: "https://untitled.urbansheep.com/post/22054570"
-title: "518480512"
-linkurl: http://twitter.com/urbansheep/statuses/518480512
+title:
+tags:
+    - твиты
 ---
-<p>Пост и картинки про систему рекомендаций в Афише: <a href="http://b23.ru/cpa">http://b23.ru/cpa</a> . Да, хвастаюсь, хотя никакого отношения к ней не имею. Она прикольнайа!</p>
+
+
+<p>518480512 <a href="http://twitter.com/urbansheep/statuses/518480512">🐠</a></p>

```

## src/content/blog/22107875.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Опять жж что-то сломал в выдаче Ютх снова споты..." New: "520758832..."

```diff
diff --git a/src/content/blog/22107875.md b/src/content/blog/22107875.md
index caaae69..1179e20 100644
--- a/src/content/blog/22107875.md
+++ b/src/content/blog/22107875.md
@@ -1,9 +1,12 @@
 ---
 id: 22107875
-form: link
+form: regular
 date: 2007-12-21 12:57:00
 tumblr: "https://untitled.urbansheep.com/post/22107875"
-title: "520758832"
-linkurl: http://twitter.com/urbansheep/statuses/520758832
+title:
+tags:
+    - твиты
 ---
-<p>Опять жж что-то сломал в выдаче&hellip; Ютх снова спотыкается и не забирает заголовки&hellip; Когда ж я тебя допишу, зайчик ты мой&hellip;</p>
+
+
+<p>520758832 <a href="http://twitter.com/urbansheep/statuses/520758832">🐠</a></p>

```

## src/content/blog/22210442.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Самым большим недостатком Rrrrr1, всё же, являе..." New: "525150242..."

```diff
diff --git a/src/content/blog/22210442.md b/src/content/blog/22210442.md
index 378e072..9ca9d21 100644
--- a/src/content/blog/22210442.md
+++ b/src/content/blog/22210442.md
@@ -1,9 +1,12 @@
 ---
 id: 22210442
-form: link
+form: regular
 date: 2007-12-23 06:51:00
 tumblr: "https://untitled.urbansheep.com/post/22210442"
-title: "525150242"
-linkurl: http://twitter.com/urbansheep/statuses/525150242
+title:
+tags:
+    - твиты
 ---
-<p>Самым большим недостатком Rrrrr1, всё же, является размер&hellip; Самым главным недостатком меня является неумение ею пользоваться.</p>
+
+
+<p>525150242 <a href="http://twitter.com/urbansheep/statuses/525150242">🐠</a></p>

```

## src/content/blog/22283134.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Близнецы собираются, и громко напевают “In your..." New: "528697062..."

```diff
diff --git a/src/content/blog/22283134.md b/src/content/blog/22283134.md
index 0fb2f2a..4496832 100644
--- a/src/content/blog/22283134.md
+++ b/src/content/blog/22283134.md
@@ -1,15 +1,12 @@
 ---
 id: 22283134
-form: link
+form: regular
 date: 2007-12-24 15:39:00
 tumblr: "https://untitled.urbansheep.com/post/22283134"
-title: "528697062"
-linkurl: http://twitter.com/urbansheep/statuses/528697062
+title:
 tags:
     - твиты
-    - близнецы
-    - House MD
-    - песни и пляски
-
 ---
-<p>Близнецы собираются, и громко напевают “In your love my salvation lies” под музыку в Orange sky из саундтрека ко второму сезону House MD.</p>
+
+
+<p>528697062 <a href="http://twitter.com/urbansheep/statuses/528697062">🐠</a></p>

```

## src/content/blog/22292914.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Сеть аптек «Тридцать жесть и жесть»..." New: "529062742..."

```diff
diff --git a/src/content/blog/22292914.md b/src/content/blog/22292914.md
index 24f3b33..ceab8ea 100644
--- a/src/content/blog/22292914.md
+++ b/src/content/blog/22292914.md
@@ -1,12 +1,12 @@
 ---
 id: 22292914
-form: link
+form: regular
 date: 2007-12-24 18:54:00
 tumblr: "https://untitled.urbansheep.com/post/22292914"
-title: "529062742"
-linkurl: http://twitter.com/urbansheep/statuses/529062742
+title:
 tags:
     - твиты
-
 ---
-<p>Сеть аптек «Тридцать жесть и жесть»</p>
+
+
+<p>529062742 <a href="http://twitter.com/urbansheep/statuses/529062742">🐠</a></p>

```

## src/content/blog/22368330.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Третий сезон House MD отличается от первых двух..." New: "532915812..."

```diff
diff --git a/src/content/blog/22368330.md b/src/content/blog/22368330.md
index f9dffd4..3b502c2 100644
--- a/src/content/blog/22368330.md
+++ b/src/content/blog/22368330.md
@@ -1,14 +1,12 @@
 ---
 id: 22368330
-form: link
+form: regular
 date: 2007-12-26 03:16:00
 tumblr: "https://untitled.urbansheep.com/post/22368330"
-title: "532915812"
-linkurl: http://twitter.com/urbansheep/statuses/532915812
+title:
 tags:
     - твиты
-    - House MD
-    - letmeshowyou
-
 ---
-<p>Третий сезон House MD отличается от первых двух, и очень, очень нравится. Ситуация «Инфан террибль» сменилась игрой «нашла коса на камень»!</p>
+
+
+<p>532915812 <a href="http://twitter.com/urbansheep/statuses/532915812">🐠</a></p>

```

## src/content/blog/22370469.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/22370469.md b/src/content/blog/22370469.md
index 10213cf..c76dfc2 100644
--- a/src/content/blog/22370469.md
+++ b/src/content/blog/22370469.md
@@ -1,16 +1,12 @@
 ---
 id: 22370469
-form: link
+form: regular
 date: 2007-12-26 03:27:00
 tumblr: "https://untitled.urbansheep.com/post/22370469"
-title: "532932772"
-linkurl: http://twitter.com/urbansheep/statuses/532932772
+title:
 tags:
     - твиты
-    - House MD
-    - мизантропия
-    - letmeshowyou
-
 ---
-<p>«— Нет-нет-нет. Зачем работать с людьми, если ты, очевидно, ненавидишь людей?»</p>
-<p>Отличные они там все!</p>
+
+
+<p>532932772 <a href="http://twitter.com/urbansheep/statuses/532932772">🐠</a></p>

```

## src/content/blog/22409528.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Не все люди одинаково невыносимы. Афиша запуска..." New: "Соцсеть на Афише..."

```diff
diff --git a/src/content/blog/22409528.md b/src/content/blog/22409528.md
index 944b148..4ddeeac 100644
--- a/src/content/blog/22409528.md
+++ b/src/content/blog/22409528.md
@@ -1,14 +1,12 @@
 ---
 id: 22409528
-form: link
+form: regular
 date: 2007-12-26 21:12:00
 tumblr: "https://untitled.urbansheep.com/post/22409528"
-title: "Соцсеть на Афише"
-linkurl: http://twitter.com/urbansheep/statuses/534919942
+title:
 tags:
-    - про работу
     - твиты
-    - Афиша
-
 ---
-<p>Не все люди одинаково невыносимы. Афиша запускает социальную сеть (френды): <a href="http://b23.ru/clp">http://b23.ru/clp</a> Привет!</p>
+
+
+<p>Соцсеть на Афише <a href="http://twitter.com/urbansheep/statuses/534919942">🐠</a></p>

```

## src/content/blog/22745619.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Что делать: с тобой в комнате жертва ночного ап..." New: "551178752..."

```diff
diff --git a/src/content/blog/22745619.md b/src/content/blog/22745619.md
index 60be01c..dac36ad 100644
--- a/src/content/blog/22745619.md
+++ b/src/content/blog/22745619.md
@@ -1,9 +1,12 @@
 ---
 id: 22745619
-form: link
+form: regular
 date: 2008-01-01 09:42:00
 tumblr: "https://untitled.urbansheep.com/post/22745619"
-title: "551178752"
-linkurl: http://twitter.com/urbansheep/statuses/551178752
+title:
+tags:
+    - твиты
 ---
-<p>Что делать: с тобой в комнате жертва ночного апноэ, и ты не можешь ей помочь? Силиконовые наушники, и негромко - физраствор из Хисаиши. Фрр.</p>
+
+
+<p>551178752 <a href="http://twitter.com/urbansheep/statuses/551178752">🐠</a></p>

```

## src/content/blog/23207664.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/23207664.md b/src/content/blog/23207664.md
index a04bc0b..3df6ab9 100644
--- a/src/content/blog/23207664.md
+++ b/src/content/blog/23207664.md
@@ -1,10 +1,12 @@
 ---
 id: 23207664
-form: link
+form: regular
 date: 2008-01-08 00:03:34
 tumblr: "https://untitled.urbansheep.com/post/23207664"
-title: "Четыре семьи с одной фамилией и под одной крышей"
-linkurl: http://twitter.com/urbansheep/statuses/572612812
+title:
+tags:
+    - твиты
 ---
-<p>—&nbsp;А прихожую можно было бы и побольше сделать.</p>
-<p>—&nbsp;Они же не рассчитывали на итальянские семьи.</p>
+
+
+<p>Четыре семьи с одной фамилией и под одной крышей <a href="http://twitter.com/urbansheep/statuses/572612812">🐠</a></p>

```

## src/content/blog/23758806.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Всё, что касается TF2 — полно небольших открыти..." New: "Интервью про ТФ2..."

```diff
diff --git a/src/content/blog/23758806.md b/src/content/blog/23758806.md
index 2cad284..708d683 100644
--- a/src/content/blog/23758806.md
+++ b/src/content/blog/23758806.md
@@ -1,13 +1,12 @@
 ---
 id: 23758806
-form: link
+form: regular
 date: 2008-01-15 04:36:00
 tumblr: "https://untitled.urbansheep.com/post/23758806"
-title: "Интервью про ТФ2"
-linkurl: http://twitter.com/urbansheep/statuses/599112372
+title:
 tags:
-    - вся жизнь игра
-    - Team Fortress 2
-
+    - твиты
 ---
-<p>Всё, что касается TF2 — полно небольших открытий и непривычной искренности. Почему так? См.&nbsp;интервью с их лид-дизайнером: <a href="http://b23.ru/c40">http://b23.ru/c40</a></p>
+
+
+<p>Интервью про ТФ2 <a href="http://twitter.com/urbansheep/statuses/599112372">🐠</a></p>

```

## src/content/blog/23819370.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Урок себе: сначала проверяй слова, потом исполь..." New: "602262782..."

```diff
diff --git a/src/content/blog/23819370.md b/src/content/blog/23819370.md
index 2432eef..084da3b 100644
--- a/src/content/blog/23819370.md
+++ b/src/content/blog/23819370.md
@@ -1,15 +1,12 @@
 ---
 id: 23819370
-form: link
+form: regular
 date: 2008-01-15 23:35:00
 tumblr: "https://untitled.urbansheep.com/post/23819370"
-title: "602262782"
-linkurl: http://twitter.com/urbansheep/statuses/602262782
+title:
 tags:
     - твиты
-    - слова
-    - родной язык
-    - правила жизни социопата
-
 ---
-<p>Урок себе: сначала проверяй слова, потом используй, даж если спешишь. Камарилья пишеццо через А и означает «гр.лиц, действ. по предв. сгов.»</p>
+
+
+<p>602262782 <a href="http://twitter.com/urbansheep/statuses/602262782">🐠</a></p>

```

## src/content/blog/24068949.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>— <em>(встрепенувшись при намеке на внимание)</..." New: "613371772..."

```diff
diff --git a/src/content/blog/24068949.md b/src/content/blog/24068949.md
index 1d0f393..b969dd0 100644
--- a/src/content/blog/24068949.md
+++ b/src/content/blog/24068949.md
@@ -1,20 +1,12 @@
 ---
 id: 24068949
-form: link
+form: regular
 date: 2008-01-18 15:41:00
 tumblr: "https://untitled.urbansheep.com/post/24068949"
-title: "613371772"
-linkurl: http://twitter.com/urbansheep/statuses/613371772
+title:
 tags:
-    - мизантропия
-    - мой домашний башорг
-    - мяу
-    - роскошь человеческого общения
-    - кошки
-    - диалоги
-
+    - твиты
 ---
-<p>— <em>(встрепенувшись при намеке на внимание)</em> Мяу?<br/>
-— Мяу&hellip; (устало) Мяу, мяу.</p>
 
-<p>Прекрасные социопатские диалоги.</p>
+
+<p>613371772 <a href="http://twitter.com/urbansheep/statuses/613371772">🐠</a></p>

```

## src/content/blog/24271674.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Хм Интересно, почему мне кажется, что песня со ..." New: "Навязчивые песенные фразы (“Morning after”)..."

```diff
diff --git a/src/content/blog/24271674.md b/src/content/blog/24271674.md
index 4b6b651..355880b 100644
--- a/src/content/blog/24271674.md
+++ b/src/content/blog/24271674.md
@@ -1,10 +1,12 @@
 ---
 id: 24271674
-form: link
+form: regular
 date: 2008-01-21 15:25:21
 tumblr: "https://untitled.urbansheep.com/post/24271674"
-title: "Навязчивые песенные фразы (“Morning after”)"
-linkurl: http://twitter.com/urbansheep/statuses/623050132
+title:
+tags:
+    - твиты
 ---
-<p>Хм&hellip; Интересно, почему мне кажется, что песня со словами &ldquo;blah-blah bla-a-ah the morning after&rdquo; принадлежит Депеш Мод? И как её найти?<br/>
-И как её, эту песню, теперь найти, чтобы она, наконец, отцепилась от меня?! <a href="http://twitter.com/urbansheep/statuses/623051182">#</a></p>
+
+
+<p>Навязчивые песенные фразы (“Morning after”) <a href="http://twitter.com/urbansheep/statuses/623050132">🐠</a></p>

```

## src/content/blog/24370253.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Гадание по тетрису в телефоне говорит, что сего..." New: "Тетрис как предчувствие..."

```diff
diff --git a/src/content/blog/24370253.md b/src/content/blog/24370253.md
index 46b867d..46c10ef 100644
--- a/src/content/blog/24370253.md
+++ b/src/content/blog/24370253.md
@@ -1,12 +1,12 @@
 ---
 id: 24370253
-form: link
+form: regular
 date: 2008-01-22 22:11:00
 tumblr: "https://untitled.urbansheep.com/post/24370253"
-title: "Тетрис как предчувствие"
-linkurl: http://twitter.com/urbansheep/statuses/628249322
+title:
 tags:
     - твиты
-
 ---
-<p>Гадание по тетрису в телефоне говорит, что сегодня у меня неудачный день, и чего-то можно добиться огромными усилиями, но все равно завалит.</p>
+
+
+<p>Тетрис как предчувствие <a href="http://twitter.com/urbansheep/statuses/628249322">🐠</a></p>

```

## src/content/blog/24442452.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Будни администратора FlickRussian:..." New: "631834872..."

```diff
diff --git a/src/content/blog/24442452.md b/src/content/blog/24442452.md
index 4d4d9fa..380e7ca 100644
--- a/src/content/blog/24442452.md
+++ b/src/content/blog/24442452.md
@@ -1,9 +1,12 @@
 ---
 id: 24442452
-form: link
+form: regular
 date: 2008-01-23 13:29:00
 tumblr: "https://untitled.urbansheep.com/post/24442452"
-title: "631834872"
-linkurl: http://twitter.com/urbansheep/statuses/631834872
+title:
+tags:
+    - твиты
 ---
-<p>Будни администратора FlickRussian: <a href="http://b23.ru/nnl">http://b23.ru/nnl</a></p>
+
+
+<p>631834872 <a href="http://twitter.com/urbansheep/statuses/631834872">🐠</a></p>

```

## src/content/blog/24442453.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>«Метки этой записи: теги, разные, нужны, теги, ..." New: "631748212..."

```diff
diff --git a/src/content/blog/24442453.md b/src/content/blog/24442453.md
index 9bdea8d..4a473c3 100644
--- a/src/content/blog/24442453.md
+++ b/src/content/blog/24442453.md
@@ -1,9 +1,12 @@
 ---
 id: 24442453
-form: link
+form: regular
 date: 2008-01-23 12:58:00
 tumblr: "https://untitled.urbansheep.com/post/24442453"
-title: "631748212"
-linkurl: http://twitter.com/urbansheep/statuses/631748212
+title:
+tags:
+    - твиты
 ---
-<p>«Метки этой записи: теги, разные, нужны, теги, разные важны.» Зло не теги (метки), зло — медленные люди. Так говорил Мизантрустра.</p>
+
+
+<p>631748212 <a href="http://twitter.com/urbansheep/statuses/631748212">🐠</a></p>

```

## src/content/blog/24442454.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Мне прислали целый диск мультика Shaun the Shee..." New: "631291122..."

```diff
diff --git a/src/content/blog/24442454.md b/src/content/blog/24442454.md
index c6442bf..227da0d 100644
--- a/src/content/blog/24442454.md
+++ b/src/content/blog/24442454.md
@@ -1,9 +1,12 @@
 ---
 id: 24442454
-form: link
+form: regular
 date: 2008-01-23 09:59:00
 tumblr: "https://untitled.urbansheep.com/post/24442454"
-title: "631291122"
-linkurl: http://twitter.com/urbansheep/statuses/631291122
+title:
+tags:
+    - твиты
 ---
-<p>Мне прислали целый диск мультика Shaun the Sheep! ПОЧТОЙ! НА ДИСКЕ! СОРОК СЕРИЙ! АААА!</p>
+
+
+<p>631291122 <a href="http://twitter.com/urbansheep/statuses/631291122">🐠</a></p>

```

## src/content/blog/24468328.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Метрополитен после повышения стоимости проезда ..." New: "633244672..."

```diff
diff --git a/src/content/blog/24468328.md b/src/content/blog/24468328.md
index 45b6135..f62825a 100644
--- a/src/content/blog/24468328.md
+++ b/src/content/blog/24468328.md
@@ -1,13 +1,12 @@
 ---
 id: 24468328
-form: link
+form: regular
 date: 2008-01-24 01:25:00
 tumblr: "https://untitled.urbansheep.com/post/24468328"
-title: "633244672"
-linkurl: http://twitter.com/urbansheep/statuses/633244672
+title:
 tags:
     - твиты
-    - Москва
-
 ---
-<p>Метрополитен после повышения стоимости проезда догадался сделать годовые пакеты дешевле. Года два от них этого ждали.</p>
+
+
+<p>633244672 <a href="http://twitter.com/urbansheep/statuses/633244672">🐠</a></p>

```

## src/content/blog/24468335.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Только что с помощью простых цифр убедил себя в..." New: "633234882..."

```diff
diff --git a/src/content/blog/24468335.md b/src/content/blog/24468335.md
index a65e95f..f2fac3f 100644
--- a/src/content/blog/24468335.md
+++ b/src/content/blog/24468335.md
@@ -1,9 +1,12 @@
 ---
 id: 24468335
-form: link
+form: regular
 date: 2008-01-24 01:22:00
 tumblr: "https://untitled.urbansheep.com/post/24468335"
-title: "633234882"
-linkurl: http://twitter.com/urbansheep/statuses/633234882
+title:
+tags:
+    - твиты
 ---
-<p>Только что с помощью простых цифр убедил себя в том, что годовой абонемент на аттракцион «московское метро» — не бред. Осталось найти 6к рур.</p>
+
+
+<p>633234882 <a href="http://twitter.com/urbansheep/statuses/633234882">🐠</a></p>

```

## src/content/blog/24493112.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Голод по умным девочкам, в свою очередь, означа..." New: "634058042..."

```diff
diff --git a/src/content/blog/24493112.md b/src/content/blog/24493112.md
index 1876d82..3615a8d 100644
--- a/src/content/blog/24493112.md
+++ b/src/content/blog/24493112.md
@@ -1,12 +1,12 @@
 ---
 id: 24493112
-form: link
+form: regular
 date: 2008-01-24 05:47:00
 tumblr: "https://untitled.urbansheep.com/post/24493112"
-title: "634058042"
-linkurl: http://twitter.com/urbansheep/statuses/634058042
+title:
 tags:
     - твиты
-
 ---
-<p>Голод по умным девочкам, в свою очередь, означает, что минимум обеспечен. И надо «выспаться и за работу». Загрузи сознание, убей голод.</p>
+
+
+<p>634058042 <a href="http://twitter.com/urbansheep/statuses/634058042">🐠</a></p>

```

## src/content/blog/24493113.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Несколько часов паузы, сознание распушилось и о..." New: "634049032..."

```diff
diff --git a/src/content/blog/24493113.md b/src/content/blog/24493113.md
index ce4ec4f..533eb23 100644
--- a/src/content/blog/24493113.md
+++ b/src/content/blog/24493113.md
@@ -1,9 +1,12 @@
 ---
 id: 24493113
-form: link
+form: regular
 date: 2008-01-24 05:44:00
 tumblr: "https://untitled.urbansheep.com/post/24493113"
-title: "634049032"
-linkurl: http://twitter.com/urbansheep/statuses/634049032
+title:
+tags:
+    - твиты
 ---
-<p>Несколько часов паузы, сознание распушилось и отдохнуло, и теперь, в отсутствие базовых потребностей, вернулся голод по умным девочкам. Нда.</p>
+
+
+<p>634049032 <a href="http://twitter.com/urbansheep/statuses/634049032">🐠</a></p>

```

## src/content/blog/24520143.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Удалил аккаунт в Pownce. Они не научились писат..." New: "635131932..."

```diff
diff --git a/src/content/blog/24520143.md b/src/content/blog/24520143.md
index 599cdbc..f1ffc89 100644
--- a/src/content/blog/24520143.md
+++ b/src/content/blog/24520143.md
@@ -1,12 +1,12 @@
 ---
 id: 24520143
-form: link
+form: regular
 date: 2008-01-24 08:23:00
 tumblr: "https://untitled.urbansheep.com/post/24520143"
-title: "635131932"
-linkurl: http://twitter.com/urbansheep/statuses/635131932
+title:
 tags:
     - твиты
-
 ---
-<p>Удалил аккаунт в Pownce. Они не научились писать кириллицей, я не нашел им применения. Каждому свое.</p>
+
+
+<p>635131932 <a href="http://twitter.com/urbansheep/statuses/635131932">🐠</a></p>

```

## src/content/blog/24531459.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>При попытках манипуляции и давления на психику,..." New: "635477452..."

```diff
diff --git a/src/content/blog/24531459.md b/src/content/blog/24531459.md
index db08b54..fb193c2 100644
--- a/src/content/blog/24531459.md
+++ b/src/content/blog/24531459.md
@@ -1,14 +1,12 @@
 ---
 id: 24531459
-form: link
+form: regular
 date: 2008-01-24 15:50:00
 tumblr: "https://untitled.urbansheep.com/post/24531459"
-title: "635477452"
-linkurl: http://twitter.com/urbansheep/statuses/635477452
+title:
 tags:
     - твиты
-    - про общение
-    - роскошь человеческого общения
-
 ---
-<p>При попытках манипуляции и давления на психику, жмет только первые секунды — пока просчитываешь мотивы. Потом — то ли скучно, то ли никак.</p>
+
+
+<p>635477452 <a href="http://twitter.com/urbansheep/statuses/635477452">🐠</a></p>

```

## src/content/blog/24550280.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Ага, а наш вечерний социальный кофе сегодня не,..." New: "636432172..."

```diff
diff --git a/src/content/blog/24550280.md b/src/content/blog/24550280.md
index af78869..0a663c6 100644
--- a/src/content/blog/24550280.md
+++ b/src/content/blog/24550280.md
@@ -1,12 +1,12 @@
 ---
 id: 24550280
-form: link
+form: regular
 date: 2008-01-24 21:42:00
 tumblr: "https://untitled.urbansheep.com/post/24550280"
-title: "636432172"
-linkurl: http://twitter.com/urbansheep/statuses/636432172
+title:
 tags:
     - твиты
-
 ---
-<p>Ага, а наш вечерний социальный кофе сегодня не, и переносится на завтра.. Так-так. Теперь найти развлечение на вечер. Себе: и это НЕ РАБОТА!</p>
+
+
+<p>636432172 <a href="http://twitter.com/urbansheep/statuses/636432172">🐠</a></p>

```

## src/content/blog/24559859.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Кое-кто, отлистав на пару месяцев назад блокнот..." New: "636757742..."

```diff
diff --git a/src/content/blog/24559859.md b/src/content/blog/24559859.md
index 1b66f99..7d98b1b 100644
--- a/src/content/blog/24559859.md
+++ b/src/content/blog/24559859.md
@@ -1,12 +1,12 @@
 ---
 id: 24559859
-form: link
+form: regular
 date: 2008-01-24 18:14:00
 tumblr: "https://untitled.urbansheep.com/post/24559859"
-title: "636757742"
-linkurl: http://twitter.com/urbansheep/statuses/636757742
+title:
 tags:
     - твиты
-
 ---
-<p>Кое-кто, отлистав на пару месяцев назад блокнот и сравнив его с жж, воскликнул: «Ты про самое интересное не пишешь! Ёмаё! :(» Made me think.</p>
+
+
+<p>636757742 <a href="http://twitter.com/urbansheep/statuses/636757742">🐠</a></p>

```

## src/content/blog/24636853.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Так Филу — удалить меня из твиттера (под нож!),..." New: "640035692..."

```diff
diff --git a/src/content/blog/24636853.md b/src/content/blog/24636853.md
index 54b397d..13fefe6 100644
--- a/src/content/blog/24636853.md
+++ b/src/content/blog/24636853.md
@@ -1,12 +1,12 @@
 ---
 id: 24636853
-form: link
+form: regular
 date: 2008-01-25 14:08:00
 tumblr: "https://untitled.urbansheep.com/post/24636853"
-title: "640035692"
-linkurl: http://twitter.com/urbansheep/statuses/640035692
+title:
 tags:
     - твиты
-
 ---
-<p>Так&hellip; Филу — удалить меня из твиттера (под нож!), а Нете — не писать мне писем, так как я не умный собеседник. Пятиминутка самоуничижения!</p>
+
+
+<p>640035692 <a href="http://twitter.com/urbansheep/statuses/640035692">🐠</a></p>

```

## src/content/blog/24636854.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Хм, у гугл-ридера поменялся favicon <br/>..." New: "640026392..."

```diff
diff --git a/src/content/blog/24636854.md b/src/content/blog/24636854.md
index 95e3d77..5a3fd20 100644
--- a/src/content/blog/24636854.md
+++ b/src/content/blog/24636854.md
@@ -1,10 +1,12 @@
 ---
 id: 24636854
-form: link
+form: regular
 date: 2008-01-25 14:04:00
 tumblr: "https://untitled.urbansheep.com/post/24636854"
-title: "640026392"
-linkurl: http://twitter.com/urbansheep/statuses/640026392
+title:
+tags:
+    - твиты
 ---
-<p>Хм, у гугл-ридера поменялся favicon&hellip; <a href="http://b23.ru/nk2">http://b23.ru/nk2</a><br/>
-Больше цветов.</p>
+
+
+<p>640026392 <a href="http://twitter.com/urbansheep/statuses/640026392">🐠</a></p>

```

## src/content/blog/24652970.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>С ногами такой длины, в таких юбках, непристойн..." New: "640816262 (непристойно рыжие)..."

```diff
diff --git a/src/content/blog/24652970.md b/src/content/blog/24652970.md
index a942f87..b79489f 100644
--- a/src/content/blog/24652970.md
+++ b/src/content/blog/24652970.md
@@ -1,15 +1,12 @@
 ---
 id: 24652970
-form: link
+form: regular
 date: 2008-01-25 18:47:00
 tumblr: "https://untitled.urbansheep.com/post/24652970"
-title: "640816262 (непристойно рыжие)"
-linkurl: http://twitter.com/urbansheep/statuses/640816262
+title:
 tags:
     - твиты
-    - девушки
-    - про работу
-    - дефицит внимания
-
 ---
-<p>С ногами такой длины, в таких юбках, непристойно рыжеволосые безумно отвлекают от работы.</p>
+
+
+<p>640816262 (непристойно рыжие) <a href="http://twitter.com/urbansheep/statuses/640816262">🐠</a></p>

```

## src/content/blog/24652972.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Навигацию через CTRL-стрелки надо было прописат..." New: "640773762..."

```diff
diff --git a/src/content/blog/24652972.md b/src/content/blog/24652972.md
index 3e19adb..cded935 100644
--- a/src/content/blog/24652972.md
+++ b/src/content/blog/24652972.md
@@ -1,9 +1,12 @@
 ---
 id: 24652972
-form: link
+form: regular
 date: 2008-01-25 18:34:00
 tumblr: "https://untitled.urbansheep.com/post/24652972"
-title: "640773762"
-linkurl: http://twitter.com/urbansheep/statuses/640773762
+title:
+tags:
+    - твиты
 ---
-<p>Навигацию через CTRL-стрелки надо было прописать в браузерный стандарт. Привыкаешь моментально.</p>
+
+
+<p>640773762 <a href="http://twitter.com/urbansheep/statuses/640773762">🐠</a></p>

```

## src/content/blog/24681795.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Неплохая реклама в гугл-почте: «Убедительные пр..." New: "641949612..."

```diff
diff --git a/src/content/blog/24681795.md b/src/content/blog/24681795.md
index 08826dc..fd96116 100644
--- a/src/content/blog/24681795.md
+++ b/src/content/blog/24681795.md
@@ -1,13 +1,12 @@
 ---
 id: 24681795
-form: link
+form: regular
 date: 2008-01-26 02:14:00
 tumblr: "https://untitled.urbansheep.com/post/24681795"
-title: "641949612"
-linkurl: http://twitter.com/urbansheep/statuses/641949612
+title:
 tags:
     - твиты
-    - вездесущий маркетинг
-
 ---
-<p>Неплохая реклама в гугл-почте: «Убедительные причины чтобы верить в Иисуса». Наверняка что-то новое выяснили.</p>
+
+
+<p>641949612 <a href="http://twitter.com/urbansheep/statuses/641949612">🐠</a></p>

```

## src/content/blog/24709568.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Оу, какая зайка у Хауза в первом эпизоде 4 сезо..." New: "643212832..."

```diff
diff --git a/src/content/blog/24709568.md b/src/content/blog/24709568.md
index fc19c62..f716615 100644
--- a/src/content/blog/24709568.md
+++ b/src/content/blog/24709568.md
@@ -1,14 +1,12 @@
 ---
 id: 24709568
-form: link
+form: regular
 date: 2008-01-26 12:12:00
 tumblr: "https://untitled.urbansheep.com/post/24709568"
-title: "643212832"
-linkurl: http://twitter.com/urbansheep/statuses/643212832
+title:
 tags:
-    - letmeshowyou
     - твиты
-    - House MD
-
 ---
-<p>Оу, какая зайка у Хауза в первом эпизоде 4 сезона&hellip; Начало многообещающее.</p>
+
+
+<p>643212832 <a href="http://twitter.com/urbansheep/statuses/643212832">🐠</a></p>

```

## src/content/blog/24721359.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>А, ещё там есть совершенно офигительная Olivia ..." New: "643939192..."

```diff
diff --git a/src/content/blog/24721359.md b/src/content/blog/24721359.md
index de22364..8495826 100644
--- a/src/content/blog/24721359.md
+++ b/src/content/blog/24721359.md
@@ -1,15 +1,12 @@
 ---
 id: 24721359
-form: link
+form: regular
 date: 2008-01-26 22:28:00
 tumblr: "https://untitled.urbansheep.com/post/24721359"
-title: "643939192"
-linkurl: http://twitter.com/urbansheep/statuses/643939192
+title:
 tags:
-    - Olivia Wilde
-    - letmeshowyou
     - твиты
-    - House MD
-
 ---
-<p>А, ещё там есть совершенно офигительная Olivia Wilde (<a href="http://b23.ru/np2">http://b23.ru/np2</a>) (10 марта 1984 г., for fuck&rsquo;s sake!)</p>
+
+
+<p>643939192 <a href="http://twitter.com/urbansheep/statuses/643939192">🐠</a></p>

```

## src/content/blog/24721360.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Гениальные, но непереводимые диалоги<br/>..." New: "643928042..."

```diff
diff --git a/src/content/blog/24721360.md b/src/content/blog/24721360.md
index 4dfa325..bc016e4 100644
--- a/src/content/blog/24721360.md
+++ b/src/content/blog/24721360.md
@@ -1,11 +1,12 @@
 ---
 id: 24721360
-form: link
+form: regular
 date: 2008-01-26 22:24:00
 tumblr: "https://untitled.urbansheep.com/post/24721360"
-title: "643928042"
-linkurl: http://twitter.com/urbansheep/statuses/643928042
+title:
+tags:
+    - твиты
 ---
-<p>Гениальные, но непереводимые диалоги&hellip;<br/>
-«— It isn&rsquo;t my dream job&hellip;<br/>
-— Actually, it is. It isn&rsquo;t your <i>dream title</i>.»</p>
+
+
+<p>643928042 <a href="http://twitter.com/urbansheep/statuses/643928042">🐠</a></p>

```

## src/content/blog/24816082.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Новый любимый чай: Fine Darjeeling из гринфилдо..." New: "648205002..."

```diff
diff --git a/src/content/blog/24816082.md b/src/content/blog/24816082.md
index cf1a5cc..33a8223 100644
--- a/src/content/blog/24816082.md
+++ b/src/content/blog/24816082.md
@@ -1,13 +1,12 @@
 ---
 id: 24816082
-form: link
+form: regular
 date: 2008-01-27 23:35:00
 tumblr: "https://untitled.urbansheep.com/post/24816082"
-title: "648205002"
-linkurl: http://twitter.com/urbansheep/statuses/648205002
+title:
 tags:
     - твиты
-    - о вкусной и здоровой пище
-
 ---
-<p>Новый любимый чай: Fine Darjeeling из гринфилдовской серии. Тот дарджилинг, который был в компании с Лапсан Сушонгом в 2002-м. Очень.</p>
+
+
+<p>648205002 <a href="http://twitter.com/urbansheep/statuses/648205002">🐠</a></p>

```

## src/content/blog/24878200.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Главред всем сообщил про «социальную сеть досви..." New: "650965762..."

```diff
diff --git a/src/content/blog/24878200.md b/src/content/blog/24878200.md
index a15aace..b5eba8b 100644
--- a/src/content/blog/24878200.md
+++ b/src/content/blog/24878200.md
@@ -1,13 +1,12 @@
 ---
 id: 24878200
-form: link
+form: regular
 date: 2008-01-28 16:45:00
 tumblr: "https://untitled.urbansheep.com/post/24878200"
-title: "650965762"
-linkurl: http://twitter.com/urbansheep/statuses/650965762
+title:
 tags:
     - твиты
-    - безжалостный постмодернизм
-
 ---
-<p>Главред всем сообщил про «социальную сеть досвидос» <a href="http://b23.ru/nax">http://b23.ru/nax</a>. Работа встала, редакция пацталом.</p>
+
+
+<p>650965762 <a href="http://twitter.com/urbansheep/statuses/650965762">🐠</a></p>

```

## src/content/blog/24878202.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Покормил организм обедом. Не дожидаясь ночи. Ор..." New: "650841252..."

```diff
diff --git a/src/content/blog/24878202.md b/src/content/blog/24878202.md
index 7c53579..f80ea5f 100644
--- a/src/content/blog/24878202.md
+++ b/src/content/blog/24878202.md
@@ -1,9 +1,12 @@
 ---
 id: 24878202
-form: link
+form: regular
 date: 2008-01-28 16:10:00
 tumblr: "https://untitled.urbansheep.com/post/24878202"
-title: "650841252"
-linkurl: http://twitter.com/urbansheep/statuses/650841252
+title:
+tags:
+    - твиты
 ---
-<p>Покормил организм обедом. Не дожидаясь ночи. Организм притих от такой щедрости, пытается понять, в чём подвох, за что ему столько любви.</p>
+
+
+<p>650841252 <a href="http://twitter.com/urbansheep/statuses/650841252">🐠</a></p>

```

## src/content/blog/24913113.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Досмотрели Сталкера. Понравилось. В общем, тепе..." New: "652432592..."

```diff
diff --git a/src/content/blog/24913113.md b/src/content/blog/24913113.md
index 2578f70..95f4f38 100644
--- a/src/content/blog/24913113.md
+++ b/src/content/blog/24913113.md
@@ -1,13 +1,12 @@
 ---
 id: 24913113
-form: link
+form: regular
 date: 2008-01-29 05:03:00
 tumblr: "https://untitled.urbansheep.com/post/24913113"
-title: "652432592"
-linkurl: http://twitter.com/urbansheep/statuses/652432592
+title:
 tags:
     - твиты
-    - про кино
-
 ---
-<p>Досмотрели Сталкера. Понравилось. В общем, теперь ясно, почему его не понимают.</p>
+
+
+<p>652432592 <a href="http://twitter.com/urbansheep/statuses/652432592">🐠</a></p>

```

## src/content/blog/24996793.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Курящие девушки — нереальный turn-off. Отрубает..." New: "656409362..."

```diff
diff --git a/src/content/blog/24996793.md b/src/content/blog/24996793.md
index 132086e..24564b5 100644
--- a/src/content/blog/24996793.md
+++ b/src/content/blog/24996793.md
@@ -1,13 +1,12 @@
 ---
 id: 24996793
-form: link
+form: regular
 date: 2008-01-29 21:43:00
 tumblr: "https://untitled.urbansheep.com/post/24996793"
-title: "656409362"
-linkurl: http://twitter.com/urbansheep/statuses/656409362
+title:
 tags:
     - твиты
-    - про девочек
-
 ---
-<p>Курящие девушки — нереальный turn-off. Отрубает любой интерес, кроме сексуального, разве что. Нелюбовь к аддиктам?</p>
+
+
+<p>656409362 <a href="http://twitter.com/urbansheep/statuses/656409362">🐠</a></p>

```

## src/content/blog/24996795.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Циников полезно отстреливать. Нет, лучше вешать..." New: "656394132..."

```diff
diff --git a/src/content/blog/24996795.md b/src/content/blog/24996795.md
index 0e92042..9f6c8ad 100644
--- a/src/content/blog/24996795.md
+++ b/src/content/blog/24996795.md
@@ -1,9 +1,12 @@
 ---
 id: 24996795
-form: link
+form: regular
 date: 2008-01-29 21:39:00
 tumblr: "https://untitled.urbansheep.com/post/24996795"
-title: "656394132"
-linkurl: http://twitter.com/urbansheep/statuses/656394132
+title:
+tags:
+    - твиты
 ---
-<p>Циников полезно отстреливать. Нет, лучше вешать. Чтобы подражатели не появлялись. Тогда выживут только самые горькие, самые настоящие.</p>
+
+
+<p>656394132 <a href="http://twitter.com/urbansheep/statuses/656394132">🐠</a></p>

```

## src/content/blog/25079406.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Время утекает сквозь пальцы. Не успеваю ничего,..." New: "Временные провалы (660212242)..."

```diff
diff --git a/src/content/blog/25079406.md b/src/content/blog/25079406.md
index f553cfe..8366aee 100644
--- a/src/content/blog/25079406.md
+++ b/src/content/blog/25079406.md
@@ -1,13 +1,12 @@
 ---
 id: 25079406
-form: link
+form: regular
 date: 2008-01-30 20:16:00
 tumblr: "https://untitled.urbansheep.com/post/25079406"
-title: "Временные провалы (660212242)"
-linkurl: http://twitter.com/urbansheep/statuses/660212242
+title:
 tags:
     - твиты
-    - дефицит внимания
-
 ---
-<p>Время утекает сквозь пальцы. Не успеваю ничего, и в то же время не понимаю, как контролировать происходящее. Весь тайм-менеджмент умер.</p>
+
+
+<p>Временные провалы (660212242) <a href="http://twitter.com/urbansheep/statuses/660212242">🐠</a></p>

```

## src/content/blog/25079407.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Объявили бокс-офис «Самого лучшего фильма». Обс..." New: "659522302..."

```diff
diff --git a/src/content/blog/25079407.md b/src/content/blog/25079407.md
index 810b015..c04f71f 100644
--- a/src/content/blog/25079407.md
+++ b/src/content/blog/25079407.md
@@ -1,9 +1,12 @@
 ---
 id: 25079407
-form: link
+form: regular
 date: 2008-01-30 15:28:27
 tumblr: "https://untitled.urbansheep.com/post/25079407"
-title: "659522302"
-linkurl: http://twitter.com/urbansheep/statuses/659522302
+title:
+tags:
+    - твиты
 ---
-<p>Объявили бокс-офис «Самого лучшего фильма». Обсуждаем теперь тему эмиграции всем городом в Новую Зеландию или Эквадор.</p>
+
+
+<p>659522302 <a href="http://twitter.com/urbansheep/statuses/659522302">🐠</a></p>

```

## src/content/blog/25084402.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>(Всё вместе это состояние, милые дети, называет..." New: "И тут он просто отупел..."

```diff
diff --git a/src/content/blog/25084402.md b/src/content/blog/25084402.md
index 26eda39..a775c5f 100644
--- a/src/content/blog/25084402.md
+++ b/src/content/blog/25084402.md
@@ -1,13 +1,12 @@
 ---
 id: 25084402
-form: link
+form: regular
 date: 2008-01-31 02:59:00
 tumblr: "https://untitled.urbansheep.com/post/25084402"
-title: "И тут он просто отупел"
-linkurl: http://twitter.com/urbansheep/statuses/660350402
+title:
 tags:
     - твиты
-    - ноотропы
-
 ---
-<p>(Всё вместе это состояние, милые дети, называется nootrop decline. Когда тупеешь окончательно, и учишься всем трюкам заново. Издержки.)</p>
+
+
+<p>И тут он просто отупел <a href="http://twitter.com/urbansheep/statuses/660350402">🐠</a></p>

```

## src/content/blog/25084404.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Чтобы поддерживать легкий наркотический эффект ..." New: "660332502..."

```diff
diff --git a/src/content/blog/25084404.md b/src/content/blog/25084404.md
index 5a99c15..34c7bc3 100644
--- a/src/content/blog/25084404.md
+++ b/src/content/blog/25084404.md
@@ -1,12 +1,12 @@
 ---
 id: 25084404
-form: link
+form: regular
 date: 2008-01-31 01:53:00
 tumblr: "https://untitled.urbansheep.com/post/25084404"
-title: "660332502"
-linkurl: http://twitter.com/urbansheep/statuses/660332502
+title:
 tags:
     - твиты
-
 ---
-<p>Чтобы поддерживать легкий наркотический эффект воображения, достаточно слушателя и товарища по реальности. Лучше — в двух разных людях.</p>
+
+
+<p>660332502 <a href="http://twitter.com/urbansheep/statuses/660332502">🐠</a></p>

```

## src/content/blog/25084405.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Говорят. Что. Broken Social Scene. В Москве. В ..." New: "660270982..."

```diff
diff --git a/src/content/blog/25084405.md b/src/content/blog/25084405.md
index b10336a..95d0476 100644
--- a/src/content/blog/25084405.md
+++ b/src/content/blog/25084405.md
@@ -1,13 +1,12 @@
 ---
 id: 25084405
-form: link
+form: regular
 date: 2008-01-31 01:34:00
 tumblr: "https://untitled.urbansheep.com/post/25084405"
-title: "660270982"
-linkurl: http://twitter.com/urbansheep/statuses/660270982
+title:
 tags:
     - твиты
-    - песни и пляски
-
 ---
-<p>Говорят. Что. Broken Social Scene. В Москве. В марте. Отложим эмиграцию в Новую Зеландию до апреля.</p>
+
+
+<p>660270982 <a href="http://twitter.com/urbansheep/statuses/660270982">🐠</a></p>

```

## src/content/blog/25084408.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Одна из близнецов говорит, что надо просто оста..." New: "660215312..."

```diff
diff --git a/src/content/blog/25084408.md b/src/content/blog/25084408.md
index e5b5166..9bb118d 100644
--- a/src/content/blog/25084408.md
+++ b/src/content/blog/25084408.md
@@ -1,9 +1,12 @@
 ---
 id: 25084408
-form: link
+form: regular
 date: 2008-01-31 01:17:14
 tumblr: "https://untitled.urbansheep.com/post/25084408"
-title: "660215312"
-linkurl: http://twitter.com/urbansheep/statuses/660215312
+title:
+tags:
+    - твиты
 ---
-<p>Одна из близнецов говорит, что надо просто остановиться, помолчать, и выключить рефлексию. Другая добавляет, что «это не та рефлексия».</p>
+
+
+<p>660215312 <a href="http://twitter.com/urbansheep/statuses/660215312">🐠</a></p>

```

## src/content/blog/25096396.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p> — диаграмма и некоторые цифры, иллюстрирующие ..." New: "660885972..."

```diff
diff --git a/src/content/blog/25096396.md b/src/content/blog/25096396.md
index 56052d0..08b654c 100644
--- a/src/content/blog/25096396.md
+++ b/src/content/blog/25096396.md
@@ -1,9 +1,12 @@
 ---
 id: 25096396
-form: link
+form: regular
 date: 2008-01-30 23:44:33
 tumblr: "https://untitled.urbansheep.com/post/25096396"
-title: "660885972"
-linkurl: http://twitter.com/urbansheep/statuses/660885972
+title:
+tags:
+    - твиты
 ---
-<p><a href="http://b23.ru/n5x">http://b23.ru/n5x</a> — диаграмма и некоторые цифры, иллюстрирующие (впечатляющий) рост Тамблера.</p>
+
+
+<p>660885972 <a href="http://twitter.com/urbansheep/statuses/660885972">🐠</a></p>

```

## src/content/blog/25235910.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Opera mini — самое интересное, что есть в мире ..." New: "665785932..."

```diff
diff --git a/src/content/blog/25235910.md b/src/content/blog/25235910.md
index f9124a5..795904f 100644
--- a/src/content/blog/25235910.md
+++ b/src/content/blog/25235910.md
@@ -1,9 +1,12 @@
 ---
 id: 25235910
-form: link
+form: regular
 date: 2008-02-01 18:12:16
 tumblr: "https://untitled.urbansheep.com/post/25235910"
-title: "665785932"
-linkurl: http://twitter.com/urbansheep/statuses/665785932
+title:
+tags:
+    - твиты
 ---
-<p>Opera mini — самое интересное, что есть в мире браузеров, пожалуй. &lt;3 &lt;3 &lt;3</p>
+
+
+<p>665785932 <a href="http://twitter.com/urbansheep/statuses/665785932">🐠</a></p>

```

## src/content/blog/25269777.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>С оперой мини почти не нужен кпк и kindle — кни..." New: "667423352..."

```diff
diff --git a/src/content/blog/25269777.md b/src/content/blog/25269777.md
index 2258676..ce995f7 100644
--- a/src/content/blog/25269777.md
+++ b/src/content/blog/25269777.md
@@ -1,13 +1,12 @@
 ---
 id: 25269777
-form: link
+form: regular
 date: 2008-02-01 21:37:00
 tumblr: "https://untitled.urbansheep.com/post/25269777"
-title: "667423352"
-linkurl: http://twitter.com/urbansheep/statuses/667423352
+title:
 tags:
     - твиты
-    - книги
-
 ---
-<p>С оперой мини почти не нужен кпк и kindle — книги с либ.ру, читать из оперы оч.удобно.</p>
+
+
+<p>667423352 <a href="http://twitter.com/urbansheep/statuses/667423352">🐠</a></p>

```

## src/content/blog/25319335.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Я вот что подумал. Если все люди (минус офис) в..." New: "669578652..."

```diff
diff --git a/src/content/blog/25319335.md b/src/content/blog/25319335.md
index 5ca0ca3..359528c 100644
--- a/src/content/blog/25319335.md
+++ b/src/content/blog/25319335.md
@@ -1,13 +1,12 @@
 ---
 id: 25319335
-form: link
+form: regular
 date: 2008-02-02 13:05:00
 tumblr: "https://untitled.urbansheep.com/post/25319335"
-title: "669578652"
-linkurl: http://twitter.com/urbansheep/statuses/669578652
+title:
 tags:
     - твиты
-    - мизантропия
-
 ---
-<p>Я вот что подумал. Если все люди (минус офис) вокруг мне не интересны, то где-то же должны быть те, кто будет интересен! Новая Зеландия?</p>
+
+
+<p>669578652 <a href="http://twitter.com/urbansheep/statuses/669578652">🐠</a></p>

```

## src/content/blog/25319336.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Дарджилинг не помогает. Хаус МД помогает. Ну и ..." New: "669576062..."

```diff
diff --git a/src/content/blog/25319336.md b/src/content/blog/25319336.md
index b587f47..ec1d617 100644
--- a/src/content/blog/25319336.md
+++ b/src/content/blog/25319336.md
@@ -1,9 +1,12 @@
 ---
 id: 25319336
-form: link
+form: regular
 date: 2008-02-02 13:04:03
 tumblr: "https://untitled.urbansheep.com/post/25319336"
-title: "669576062"
-linkurl: http://twitter.com/urbansheep/statuses/669576062
+title:
+tags:
+    - твиты
 ---
-<p>Дарджилинг не помогает. Хаус МД помогает. Ну и что, что одновременно!</p>
+
+
+<p>669576062 <a href="http://twitter.com/urbansheep/statuses/669576062">🐠</a></p>

```

## src/content/blog/25319337.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Теперь посмотрим, спасет ли меня дарджилинг от ..." New: "669485162..."

```diff
diff --git a/src/content/blog/25319337.md b/src/content/blog/25319337.md
index d6740ed..b006191 100644
--- a/src/content/blog/25319337.md
+++ b/src/content/blog/25319337.md
@@ -1,9 +1,12 @@
 ---
 id: 25319337
-form: link
+form: regular
 date: 2008-02-02 12:14:27
 tumblr: "https://untitled.urbansheep.com/post/25319337"
-title: "669485162"
-linkurl: http://twitter.com/urbansheep/statuses/669485162
+title:
+tags:
+    - твиты
 ---
-<p>Теперь посмотрим, спасет ли меня дарджилинг от мигрени. А то давно субботней головной боли не было. Кажется, первый раз в новом году. Бе-е.</p>
+
+
+<p>669485162 <a href="http://twitter.com/urbansheep/statuses/669485162">🐠</a></p>

```

## src/content/blog/25332273.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>попили чаю с козко, отвели ее до автобуса, а са..." New: "670245212..."

```diff
diff --git a/src/content/blog/25332273.md b/src/content/blog/25332273.md
index f3ad10b..99265a6 100644
--- a/src/content/blog/25332273.md
+++ b/src/content/blog/25332273.md
@@ -1,12 +1,12 @@
 ---
 id: 25332273
-form: link
+form: regular
 date: 2008-02-02 22:57:00
 tumblr: "https://untitled.urbansheep.com/post/25332273"
-title: "670245212"
-linkurl: http://twitter.com/urbansheep/statuses/670245212
+title:
 tags:
     - твиты
-
 ---
-<p>попили чаю с козко, отвели ее до автобуса, а сами пошли на монстро. тыгыдым</p>
+
+
+<p>670245212 <a href="http://twitter.com/urbansheep/statuses/670245212">🐠</a></p>

```

## src/content/blog/25341503.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Так-так, опера мини не понимает size в текстовы..." New: "670560592..."

```diff
diff --git a/src/content/blog/25341503.md b/src/content/blog/25341503.md
index 03bcb3d..fe5336c 100644
--- a/src/content/blog/25341503.md
+++ b/src/content/blog/25341503.md
@@ -1,9 +1,12 @@
 ---
 id: 25341503
-form: link
+form: regular
 date: 2008-02-02 19:43:29
 tumblr: "https://untitled.urbansheep.com/post/25341503"
-title: "670560592"
-linkurl: http://twitter.com/urbansheep/statuses/670560592
+title:
+tags:
+    - твиты
 ---
-<p>Так-так, опера мини не понимает size в текстовых полях ввода&hellip; Явный баг.</p>
+
+
+<p>670560592 <a href="http://twitter.com/urbansheep/statuses/670560592">🐠</a></p>

```

## src/content/blog/25431141.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Новое гнездо, снова без читателей, снова для то..." New: "674195382..."

```diff
diff --git a/src/content/blog/25431141.md b/src/content/blog/25431141.md
index 60b201c..73c9b36 100644
--- a/src/content/blog/25431141.md
+++ b/src/content/blog/25431141.md
@@ -1,12 +1,12 @@
 ---
 id: 25431141
-form: link
+form: regular
 date: 2008-02-04 02:04:00
 tumblr: "https://untitled.urbansheep.com/post/25431141"
-title: "674195382"
-linkurl: http://twitter.com/urbansheep/statuses/674195382
+title:
 tags:
     - твиты
-
 ---
-<p>Новое гнездо, снова без читателей, снова для того, чтобы сбежать от себя и фиксировать процесс. Такие &ldquo;сайты для текстов&rdquo; дороги тишиной.</p>
+
+
+<p>674195382 <a href="http://twitter.com/urbansheep/statuses/674195382">🐠</a></p>

```

## src/content/blog/25434806.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>О, да. Выяснили тут, что до сих пор эффективным..." New: "674398972..."

```diff
diff --git a/src/content/blog/25434806.md b/src/content/blog/25434806.md
index 925eebe..29ab5f8 100644
--- a/src/content/blog/25434806.md
+++ b/src/content/blog/25434806.md
@@ -1,12 +1,12 @@
 ---
 id: 25434806
-form: link
+form: regular
 date: 2008-02-04 03:14:00
 tumblr: "https://untitled.urbansheep.com/post/25434806"
-title: "674398972"
-linkurl: http://twitter.com/urbansheep/statuses/674398972
+title:
 tags:
     - твиты
-
 ---
-<p>О, да. Выяснили тут, что до сих пор эффективным способом проверки на вменяемость является вопрос «что вы думаете о виртуальном сексе?» Sanity check. Хотя казалось бы, столько лет уже&hellip;</p>
+
+
+<p>674398972 <a href="http://twitter.com/urbansheep/statuses/674398972">🐠</a></p>

```

## src/content/blog/25434807.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Писать письма в гмейле с телефона, устроившись ..." New: "674381232..."

```diff
diff --git a/src/content/blog/25434807.md b/src/content/blog/25434807.md
index 88a3bb3..73a2321 100644
--- a/src/content/blog/25434807.md
+++ b/src/content/blog/25434807.md
@@ -1,9 +1,12 @@
 ---
 id: 25434807
-form: link
+form: regular
 date: 2008-02-04 03:09:30
 tumblr: "https://untitled.urbansheep.com/post/25434807"
-title: "674381232"
-linkurl: http://twitter.com/urbansheep/statuses/674381232
+title:
+tags:
+    - твиты
 ---
-<p>Писать письма в гмейле с телефона, устроившись в ванне - это, конечно, прекрасный пример сибаритства. С лимитом в 450 знаков.</p>
+
+
+<p>674381232 <a href="http://twitter.com/urbansheep/statuses/674381232">🐠</a></p>

```

## src/content/blog/25458589.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Попробовал найти что-то почитать на fictionbook..." New: "675513162..."

```diff
diff --git a/src/content/blog/25458589.md b/src/content/blog/25458589.md
index fd5f027..04876d0 100644
--- a/src/content/blog/25458589.md
+++ b/src/content/blog/25458589.md
@@ -1,9 +1,12 @@
 ---
 id: 25458589
-form: link
+form: regular
 date: 2008-02-04 10:42:00
 tumblr: "https://untitled.urbansheep.com/post/25458589"
-title: "675513162"
-linkurl: http://twitter.com/urbansheep/statuses/675513162
+title:
+tags:
+    - твиты
 ---
-<p>Попробовал найти что-то почитать на fictionbook.ru через оперу мини. Не вышло. Пример того, как не надо замусоривать страницы рекламой и прочим трешем. Пошел на либ.ру.</p>
+
+
+<p>675513162 <a href="http://twitter.com/urbansheep/statuses/675513162">🐠</a></p>

```

## src/content/blog/25490101.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>«Не отправь комментарий!» Народная забава. Такж..." New: "676883172..."

```diff
diff --git a/src/content/blog/25490101.md b/src/content/blog/25490101.md
index 2c8483a..731cc35 100644
--- a/src/content/blog/25490101.md
+++ b/src/content/blog/25490101.md
@@ -1,9 +1,12 @@
 ---
 id: 25490101
-form: link
+form: regular
 date: 2008-02-05 00:02:03
 tumblr: "https://untitled.urbansheep.com/post/25490101"
-title: "676883172"
-linkurl: http://twitter.com/urbansheep/statuses/676883172
+title:
+tags:
+    - твиты
 ---
-<p>«Не отправь комментарий!» Народная забава. Также см. <a href="http://b23.ru/nrf">http://b23.ru/nrf</a> и <a href="http://b23.ru/nri">http://b23.ru/nri</a></p>
+
+
+<p>676883172 <a href="http://twitter.com/urbansheep/statuses/676883172">🐠</a></p>

```

## src/content/blog/25490105.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Над всеми ними навис призрак отсутствия любви, ..." New: "676776232..."

```diff
diff --git a/src/content/blog/25490105.md b/src/content/blog/25490105.md
index 6097bc5..efe5ca4 100644
--- a/src/content/blog/25490105.md
+++ b/src/content/blog/25490105.md
@@ -1,9 +1,12 @@
 ---
 id: 25490105
-form: link
+form: regular
 date: 2008-02-04 23:26:59
 tumblr: "https://untitled.urbansheep.com/post/25490105"
-title: "676776232"
-linkurl: http://twitter.com/urbansheep/statuses/676776232
+title:
+tags:
+    - твиты
 ---
-<p>&ldquo;Над всеми ними навис призрак отсутствия любви, леденящий душу своей нелепостью.&rdquo;</p>
+
+
+<p>676776232 <a href="http://twitter.com/urbansheep/statuses/676776232">🐠</a></p>

```

## src/content/blog/25490108.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>У меня новый жанр. Написанные и неотправленные ..." New: "676744192..."

```diff
diff --git a/src/content/blog/25490108.md b/src/content/blog/25490108.md
index c03c801..d023866 100644
--- a/src/content/blog/25490108.md
+++ b/src/content/blog/25490108.md
@@ -1,9 +1,12 @@
 ---
 id: 25490108
-form: link
+form: regular
 date: 2008-02-04 23:15:18
 tumblr: "https://untitled.urbansheep.com/post/25490108"
-title: "676744192"
-linkurl: http://twitter.com/urbansheep/statuses/676744192
+title:
+tags:
+    - твиты
 ---
-<p>У меня новый жанр. Написанные и неотправленные комментарии. Самым разным людям. Сейчас вот был комментарий для shane tracey. Дурацкий, угу.</p>
+
+
+<p>676744192 <a href="http://twitter.com/urbansheep/statuses/676744192">🐠</a></p>

```

## src/content/blog/25507200.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Учимся на своих ошибках. Новый мир: как выбират..." New: "677720382..."

```diff
diff --git a/src/content/blog/25507200.md b/src/content/blog/25507200.md
index 74aed95..7abbe19 100644
--- a/src/content/blog/25507200.md
+++ b/src/content/blog/25507200.md
@@ -1,9 +1,12 @@
 ---
 id: 25507200
-form: link
+form: regular
 date: 2008-02-05 01:21:00
 tumblr: "https://untitled.urbansheep.com/post/25507200"
-title: "677720382"
-linkurl: http://twitter.com/urbansheep/statuses/677720382
+title:
+tags:
+    - твиты
 ---
-<p>Учимся на своих ошибках. Новый мир: как выбирать в пространстве с измерениями «важное», «интересное», «красивое» и «простое». Дать себе мастер-класс по целеполаганию?</p>
+
+
+<p>677720382 <a href="http://twitter.com/urbansheep/statuses/677720382">🐠</a></p>

```

## src/content/blog/25556120.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Моя любимая группа во фликре: (NSFW)..." New: "679468252..."

```diff
diff --git a/src/content/blog/25556120.md b/src/content/blog/25556120.md
index 11bff6f..4ab6820 100644
--- a/src/content/blog/25556120.md
+++ b/src/content/blog/25556120.md
@@ -1,9 +1,12 @@
 ---
 id: 25556120
-form: link
+form: regular
 date: 2008-02-05 14:04:15
 tumblr: "https://untitled.urbansheep.com/post/25556120"
-title: "679468252"
-linkurl: http://twitter.com/urbansheep/statuses/679468252
+title:
+tags:
+    - твиты
 ---
-<p>Моя любимая группа во фликре: <a href="http://b23.ru/nf3">http://b23.ru/nf3</a> (NSFW)</p>
+
+
+<p>679468252 <a href="http://twitter.com/urbansheep/statuses/679468252">🐠</a></p>

```

## src/content/blog/25588227.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Как ни смешно, но я сегодня придумал дейтинг-се..." New: "680785832..."

```diff
diff --git a/src/content/blog/25588227.md b/src/content/blog/25588227.md
index ab5b979..cfad387 100644
--- a/src/content/blog/25588227.md
+++ b/src/content/blog/25588227.md
@@ -1,9 +1,12 @@
 ---
 id: 25588227
-form: link
+form: regular
 date: 2008-02-05 21:33:03
 tumblr: "https://untitled.urbansheep.com/post/25588227"
-title: "680785832"
-linkurl: http://twitter.com/urbansheep/statuses/680785832
+title:
+tags:
+    - твиты
 ---
-<p>Как ни смешно, но я сегодня придумал дейтинг-сервис для социопатов. Рассказал про него tobe, тот почему-то думает, что это хорошая идея.</p>
+
+
+<p>680785832 <a href="http://twitter.com/urbansheep/statuses/680785832">🐠</a></p>

```

## src/content/blog/25592333.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Расплатились сегодня с хостингом. До августа по..." New: "680846272..."

```diff
diff --git a/src/content/blog/25592333.md b/src/content/blog/25592333.md
index fe0e3ff..0ed292c 100644
--- a/src/content/blog/25592333.md
+++ b/src/content/blog/25592333.md
@@ -1,9 +1,12 @@
 ---
 id: 25592333
-form: link
+form: regular
 date: 2008-02-05 22:39:01
 tumblr: "https://untitled.urbansheep.com/post/25592333"
-title: "680846272"
-linkurl: http://twitter.com/urbansheep/statuses/680846272
+title:
+tags:
+    - твиты
 ---
-<p>Расплатились сегодня с хостингом. До августа полоски, б23 и urbansheep.ru в безопасности.</p>
+
+
+<p>680846272 <a href="http://twitter.com/urbansheep/statuses/680846272">🐠</a></p>

```

## src/content/blog/25653016.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Ну, хорошо Тогда снова попробуем “(10-2)*5 dash..." New: "683280622..."

```diff
diff --git a/src/content/blog/25653016.md b/src/content/blog/25653016.md
index fba1934..9b5e408 100644
--- a/src/content/blog/25653016.md
+++ b/src/content/blog/25653016.md
@@ -1,9 +1,12 @@
 ---
 id: 25653016
-form: link
+form: regular
 date: 2008-02-06 14:51:52
 tumblr: "https://untitled.urbansheep.com/post/25653016"
-title: "683280622"
-linkurl: http://twitter.com/urbansheep/statuses/683280622
+title:
+tags:
+    - твиты
 ---
-<p>Ну, хорошо&hellip; Тогда снова попробуем “(10-2)*5 dash”. (Классика лайфхака: <a href="http://b23.ru/ni3">http://b23.ru/ni3</a>)</p>
+
+
+<p>683280622 <a href="http://twitter.com/urbansheep/statuses/683280622">🐠</a></p>

```

## src/content/blog/25735377.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Что я узнал за вчера: если у тебя есть ресурсы,..." New: "686318382..."

```diff
diff --git a/src/content/blog/25735377.md b/src/content/blog/25735377.md
index 049d035..3df828f 100644
--- a/src/content/blog/25735377.md
+++ b/src/content/blog/25735377.md
@@ -1,9 +1,12 @@
 ---
 id: 25735377
-form: link
+form: regular
 date: 2008-02-07 12:52:08
 tumblr: "https://untitled.urbansheep.com/post/25735377"
-title: "686318382"
-linkurl: http://twitter.com/urbansheep/statuses/686318382
+title:
+tags:
+    - твиты
 ---
-<p>Что я узнал за вчера: если у тебя есть ресурсы, ты обязан их пускать в дело, особенно если экономия происходит постоянно.</p>
+
+
+<p>686318382 <a href="http://twitter.com/urbansheep/statuses/686318382">🐠</a></p>

```

## src/content/blog/25749904.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Для работы в компании по проектированию интерфе..." New: "686882492..."

```diff
diff --git a/src/content/blog/25749904.md b/src/content/blog/25749904.md
index 9e31b19..34cbf42 100644
--- a/src/content/blog/25749904.md
+++ b/src/content/blog/25749904.md
@@ -1,9 +1,12 @@
 ---
 id: 25749904
-form: link
+form: regular
 date: 2008-02-07 16:52:27
 tumblr: "https://untitled.urbansheep.com/post/25749904"
-title: "686882492"
-linkurl: http://twitter.com/urbansheep/statuses/686882492
+title:
+tags:
+    - твиты
 ---
-<p>Для работы в компании по проектированию интерфейсов требуется девушка для расставления элементов на должность «Царица полей».</p>
+
+
+<p>686882492 <a href="http://twitter.com/urbansheep/statuses/686882492">🐠</a></p>

```

## src/content/blog/25749905.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Мигрень, ёмаё. Думать приходится быстрее, но с ..." New: "686875392..."

```diff
diff --git a/src/content/blog/25749905.md b/src/content/blog/25749905.md
index 78a3aa9..5ded568 100644
--- a/src/content/blog/25749905.md
+++ b/src/content/blog/25749905.md
@@ -1,14 +1,12 @@
 ---
 id: 25749905
-form: link
+form: regular
 date: 2008-02-07 16:52:00
 tumblr: "https://untitled.urbansheep.com/post/25749905"
-title: "686875392"
-linkurl: http://twitter.com/urbansheep/statuses/686875392
+title:
 tags:
     - твиты
-    - мигрень
-    - мизантропия
-
 ---
-<p>Мигрень, ёмаё. Думать приходится быстрее, но с перерывами. Чужая медленность или болтливость раздража. Чёрт, клавиатура эта ещё стучит.</p>
+
+
+<p>686875392 <a href="http://twitter.com/urbansheep/statuses/686875392">🐠</a></p>

```

## src/content/blog/25769874.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Какое же фантастическое счастье, что Хисаиши и ..." New: "687487002..."

```diff
diff --git a/src/content/blog/25769874.md b/src/content/blog/25769874.md
index d1738de..ca53e33 100644
--- a/src/content/blog/25769874.md
+++ b/src/content/blog/25769874.md
@@ -1,9 +1,12 @@
 ---
 id: 25769874
-form: link
+form: regular
 date: 2008-02-07 21:11:04
 tumblr: "https://untitled.urbansheep.com/post/25769874"
-title: "687487002"
-linkurl: http://twitter.com/urbansheep/statuses/687487002
+title:
+tags:
+    - твиты
 ---
-<p>Какое же фантастическое счастье, что Хисаиши и Миядзаки любят Запад больше, чем Восток, и сами при этом являются восточными персонажами.</p>
+
+
+<p>687487002 <a href="http://twitter.com/urbansheep/statuses/687487002">🐠</a></p>

```

## src/content/blog/25791852.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Так-так. Три часа ночи опять. А вставать в 9. Т..." New: "688719992..."

```diff
diff --git a/src/content/blog/25791852.md b/src/content/blog/25791852.md
index 5126e12..a1d1196 100644
--- a/src/content/blog/25791852.md
+++ b/src/content/blog/25791852.md
@@ -1,9 +1,12 @@
 ---
 id: 25791852
-form: link
+form: regular
 date: 2008-02-08 03:05:33
 tumblr: "https://untitled.urbansheep.com/post/25791852"
-title: "688719992"
-linkurl: http://twitter.com/urbansheep/statuses/688719992
+title:
+tags:
+    - твиты
 ---
-<p>Так-так. Три часа ночи опять. А вставать в 9. Так-так. Сон это святое, дорогая, да? Так ты, кажется, говоришь? Всех разогнала, сама вали!</p>
+
+
+<p>688719992 <a href="http://twitter.com/urbansheep/statuses/688719992">🐠</a></p>

```

## src/content/blog/25791853.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Педокролики делают мир добрее? Не знаю. Ладно. ..." New: "688717372..."

```diff
diff --git a/src/content/blog/25791853.md b/src/content/blog/25791853.md
index d2f3840..664469f 100644
--- a/src/content/blog/25791853.md
+++ b/src/content/blog/25791853.md
@@ -1,9 +1,12 @@
 ---
 id: 25791853
-form: link
+form: regular
 date: 2008-02-08 03:05:33
 tumblr: "https://untitled.urbansheep.com/post/25791853"
-title: "688717372"
-linkurl: http://twitter.com/urbansheep/statuses/688717372
+title:
+tags:
+    - твиты
 ---
-<p>Педокролики делают мир&hellip; добрее? Не знаю. Ладно. Будем считать, что педокролики делают мир. Вам сюда: <a href="http://b23.ru/nqi">http://b23.ru/nqi</a></p>
+
+
+<p>688717372 <a href="http://twitter.com/urbansheep/statuses/688717372">🐠</a></p>

```

## src/content/blog/25837656.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Пришли на отчетную презентацию разработчиков по..." New: "690269352..."

```diff
diff --git a/src/content/blog/25837656.md b/src/content/blog/25837656.md
index 08cda7b..a7f365d 100644
--- a/src/content/blog/25837656.md
+++ b/src/content/blog/25837656.md
@@ -1,9 +1,12 @@
 ---
 id: 25837656
-form: link
+form: regular
 date: 2008-02-08 16:06:40
 tumblr: "https://untitled.urbansheep.com/post/25837656"
-title: "690269352"
-linkurl: http://twitter.com/urbansheep/statuses/690269352
+title:
+tags:
+    - твиты
 ---
-<p>Пришли на отчетную презентацию разработчиков по итерации. Соцсеть, волшебство, все дела. Ждем начала. Пьем чай.</p>
+
+
+<p>690269352 <a href="http://twitter.com/urbansheep/statuses/690269352">🐠</a></p>

```

## src/content/blog/25872677.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>А вот Афиша открыла сервис рекомендаций кино: Д..." New: "691892152..."

```diff
diff --git a/src/content/blog/25872677.md b/src/content/blog/25872677.md
index 2482b98..82bdb7b 100644
--- a/src/content/blog/25872677.md
+++ b/src/content/blog/25872677.md
@@ -1,13 +1,12 @@
 ---
 id: 25872677
-form: link
+form: regular
 date: 2008-02-09 01:21:00
 tumblr: "https://untitled.urbansheep.com/post/25872677"
-title: "691892152"
-linkurl: http://twitter.com/urbansheep/statuses/691892152
+title:
 tags:
     - твиты
-    - про работу
-
 ---
-<p>А вот Афиша открыла сервис рекомендаций кино: <a href="http://b23.ru/nxa">http://b23.ru/nxa</a> Для некоторых даже хорошо работает.</p>
+
+
+<p>691892152 <a href="http://twitter.com/urbansheep/statuses/691892152">🐠</a></p>

```

## src/content/blog/25915865.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>sellme.ru ни черта не понимает ни в русском язы..." New: "693298262..."

```diff
diff --git a/src/content/blog/25915865.md b/src/content/blog/25915865.md
index 01dc211..df8dd00 100644
--- a/src/content/blog/25915865.md
+++ b/src/content/blog/25915865.md
@@ -1,9 +1,12 @@
 ---
 id: 25915865
-form: link
+form: regular
 date: 2008-02-09 16:25:36
 tumblr: "https://untitled.urbansheep.com/post/25915865"
-title: "693298262"
-linkurl: http://twitter.com/urbansheep/statuses/693298262
+title:
+tags:
+    - твиты
 ---
-<p>sellme.ru ни черта не понимает ни в русском языке, ни в темах, на которые пишет. «Squidoo никому не нужен», угу. Do yer homework, kid.</p>
+
+
+<p>693298262 <a href="http://twitter.com/urbansheep/statuses/693298262">🐠</a></p>

```

## src/content/blog/25915866.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Не эстетично ни разу, но нитки от чайных пакети..." New: "693168412..."

```diff
diff --git a/src/content/blog/25915866.md b/src/content/blog/25915866.md
index 6ec2ba4..a2af292 100644
--- a/src/content/blog/25915866.md
+++ b/src/content/blog/25915866.md
@@ -1,9 +1,12 @@
 ---
 id: 25915866
-form: link
+form: regular
 date: 2008-02-09 16:25:36
 tumblr: "https://untitled.urbansheep.com/post/25915866"
-title: "693168412"
-linkurl: http://twitter.com/urbansheep/statuses/693168412
+title:
+tags:
+    - твиты
 ---
-<p>Не эстетично ни разу, но нитки от чайных пакетиков удобно использовать в качестве флосса. Безотходное применение.</p>
+
+
+<p>693168412 <a href="http://twitter.com/urbansheep/statuses/693168412">🐠</a></p>

```

## src/content/blog/25918577.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Про русский язык: в этом самом языке нет такого..." New: "693525342..."

```diff
diff --git a/src/content/blog/25918577.md b/src/content/blog/25918577.md
index cc49ba6..69ebb1d 100644
--- a/src/content/blog/25918577.md
+++ b/src/content/blog/25918577.md
@@ -1,9 +1,12 @@
 ---
 id: 25918577
-form: link
+form: regular
 date: 2008-02-09 17:25:38
 tumblr: "https://untitled.urbansheep.com/post/25918577"
-title: "693525342"
-linkurl: http://twitter.com/urbansheep/statuses/693525342
+title:
+tags:
+    - твиты
 ---
-<p>Про русский язык: в этом самом языке нет такого оборота, как «с куском соли». Зато есть словари! <a href="http://b23.ru/nxq">http://b23.ru/nxq</a></p>
+
+
+<p>693525342 <a href="http://twitter.com/urbansheep/statuses/693525342">🐠</a></p>

```

## src/content/blog/25921703.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>@slaff, ваш пост про MS/Flickr/Yahoo жжот Ещё о..." New: "693675552..."

```diff
diff --git a/src/content/blog/25921703.md b/src/content/blog/25921703.md
index 051a16f..962d711 100644
--- a/src/content/blog/25921703.md
+++ b/src/content/blog/25921703.md
@@ -1,9 +1,12 @@
 ---
 id: 25921703
-form: link
+form: regular
 date: 2008-02-09 18:25:42
 tumblr: "https://untitled.urbansheep.com/post/25921703"
-title: "693675552"
-linkurl: http://twitter.com/urbansheep/statuses/693675552
+title:
+tags:
+    - твиты
 ---
-<p>@slaff, ваш пост про MS/Flickr/Yahoo жжот&hellip; Ещё один «кусок соли»! Похоже, люди вообще перестали думать или хотя бы читать. Жесть ваще.</p>
+
+
+<p>693675552 <a href="http://twitter.com/urbansheep/statuses/693675552">🐠</a></p>

```

## src/content/blog/25921706.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>О-о, вот это пять: «Находка: называть корявые п..." New: "693603282..."

```diff
diff --git a/src/content/blog/25921706.md b/src/content/blog/25921706.md
index 5cbeade..1c6fbca 100644
--- a/src/content/blog/25921706.md
+++ b/src/content/blog/25921706.md
@@ -1,9 +1,12 @@
 ---
 id: 25921706
-form: link
+form: regular
 date: 2008-02-09 18:25:43
 tumblr: "https://untitled.urbansheep.com/post/25921706"
-title: "693603282"
-linkurl: http://twitter.com/urbansheep/statuses/693603282
+title:
+tags:
+    - твиты
 ---
-<p>О-о, вот это пять: «Находка: называть корявые переводы «кусками соли» ©@ruguevara</p>
+
+
+<p>693603282 <a href="http://twitter.com/urbansheep/statuses/693603282">🐠</a></p>

```

## src/content/blog/25921707.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Какое же это глупое занятие — объяснять другим ..." New: "693601632..."

```diff
diff --git a/src/content/blog/25921707.md b/src/content/blog/25921707.md
index 54d62dd..d71006f 100644
--- a/src/content/blog/25921707.md
+++ b/src/content/blog/25921707.md
@@ -1,9 +1,12 @@
 ---
 id: 25921707
-form: link
+form: regular
 date: 2008-02-09 18:25:43
 tumblr: "https://untitled.urbansheep.com/post/25921707"
-title: "693601632"
-linkurl: http://twitter.com/urbansheep/statuses/693601632
+title:
+tags:
+    - твиты
 ---
-<p>Какое же это глупое занятие — объяснять другим какие-то базовые и очевидные вещи, когда они считают, что всё понимают&hellip; Ух.</p>
+
+
+<p>693601632 <a href="http://twitter.com/urbansheep/statuses/693601632">🐠</a></p>

```

## src/content/blog/25921708.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>@ideali, ты не скучный, ты просто (сдержавшись,..." New: "693598292..."

```diff
diff --git a/src/content/blog/25921708.md b/src/content/blog/25921708.md
index f6c10ce..b8d724e 100644
--- a/src/content/blog/25921708.md
+++ b/src/content/blog/25921708.md
@@ -1,9 +1,12 @@
 ---
 id: 25921708
-form: link
+form: regular
 date: 2008-02-09 18:25:44
 tumblr: "https://untitled.urbansheep.com/post/25921708"
-title: "693598292"
-linkurl: http://twitter.com/urbansheep/statuses/693598292
+title:
+tags:
+    - твиты
 ---
-<p>@ideali, ты не скучный, ты просто (сдержавшись, чтобы не написать «идиот») не о том. У меня среди рекомендаций нет ничего стандартного. И-и?</p>
+
+
+<p>693598292 <a href="http://twitter.com/urbansheep/statuses/693598292">🐠</a></p>

```

## src/content/blog/25921709.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Это не находка. Это ошибка. Если не умеете прид..." New: "693592382..."

```diff
diff --git a/src/content/blog/25921709.md b/src/content/blog/25921709.md
index 21f891f..838a1d1 100644
--- a/src/content/blog/25921709.md
+++ b/src/content/blog/25921709.md
@@ -1,9 +1,12 @@
 ---
 id: 25921709
-form: link
+form: regular
 date: 2008-02-09 18:25:44
 tumblr: "https://untitled.urbansheep.com/post/25921709"
-title: "693592382"
-linkurl: http://twitter.com/urbansheep/statuses/693592382
+title:
+tags:
+    - твиты
 ---
-<p>Это не находка. Это ошибка. Если не умеете придумать руский аналог для своего изобретения — пишите по-английски. И даже тогда вас не поймут.</p>
+
+
+<p>693592382 <a href="http://twitter.com/urbansheep/statuses/693592382">🐠</a></p>

```

## src/content/blog/25980397.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Битва с очередной д-линковской точкой доступа. ..." New: "695962832..."

```diff
diff --git a/src/content/blog/25980397.md b/src/content/blog/25980397.md
index e385c92..a5eec66 100644
--- a/src/content/blog/25980397.md
+++ b/src/content/blog/25980397.md
@@ -1,9 +1,12 @@
 ---
 id: 25980397
-form: link
+form: regular
 date: 2008-02-10 15:58:10
 tumblr: "https://untitled.urbansheep.com/post/25980397"
-title: "695962832"
-linkurl: http://twitter.com/urbansheep/statuses/695962832
+title:
+tags:
+    - твиты
 ---
-<p>Битва с очередной д-линковской точкой доступа. Игра &lsquo;пойми, что ты упустил, и исправь&rsquo;. Танцуем с бубнами.</p>
+
+
+<p>695962832 <a href="http://twitter.com/urbansheep/statuses/695962832">🐠</a></p>

```

## src/content/blog/25980398.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Новый компьютер дома. NVidia 8800GTS. MyBook 2T..." New: "695955762..."

```diff
diff --git a/src/content/blog/25980398.md b/src/content/blog/25980398.md
index ad1dcb4..be41dc9 100644
--- a/src/content/blog/25980398.md
+++ b/src/content/blog/25980398.md
@@ -1,9 +1,12 @@
 ---
 id: 25980398
-form: link
+form: regular
 date: 2008-02-10 15:58:10
 tumblr: "https://untitled.urbansheep.com/post/25980398"
-title: "695955762"
-linkurl: http://twitter.com/urbansheep/statuses/695955762
+title:
+tags:
+    - твиты
 ---
-<p>Новый компьютер дома. NVidia 8800GTS. MyBook 2TB в рейде. Мышь MS Habu. М-м&hellip;</p>
+
+
+<p>695955762 <a href="http://twitter.com/urbansheep/statuses/695955762">🐠</a></p>

```

## src/content/blog/25982824.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Всё ещё стучим в бубен. Суров д-линк. С одинако..." New: "696082592..."

```diff
diff --git a/src/content/blog/25982824.md b/src/content/blog/25982824.md
index f615bc4..e46cdc7 100644
--- a/src/content/blog/25982824.md
+++ b/src/content/blog/25982824.md
@@ -1,9 +1,12 @@
 ---
 id: 25982824
-form: link
+form: regular
 date: 2008-02-10 16:58:11
 tumblr: "https://untitled.urbansheep.com/post/25982824"
-title: "696082592"
-linkurl: http://twitter.com/urbansheep/statuses/696082592
+title:
+tags:
+    - твиты
 ---
-<p>Всё ещё стучим в бубен. Суров д-линк. С одинаковыми настройками старая точка доступа работает, а новая нет. Бу.</p>
+
+
+<p>696082592 <a href="http://twitter.com/urbansheep/statuses/696082592">🐠</a></p>

```

## src/content/blog/26046368.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>М-м Прогнал ради любопытства стресс-тест из Cou..." New: "699010902..."

```diff
diff --git a/src/content/blog/26046368.md b/src/content/blog/26046368.md
index 62ac43a..81e12b3 100644
--- a/src/content/blog/26046368.md
+++ b/src/content/blog/26046368.md
@@ -1,9 +1,12 @@
 ---
 id: 26046368
-form: link
+form: regular
 date: 2008-02-11 13:33:53
 tumblr: "https://untitled.urbansheep.com/post/26046368"
-title: "699010902"
-linkurl: http://twitter.com/urbansheep/statuses/699010902
+title:
+tags:
+    - твиты
 ---
-<p>М-м&hellip; Прогнал ради любопытства стресс-тест из Counterstrike: Source. Число FPS не падает ниже 290. Bioshock летает. Не слабо&hellip;</p>
+
+
+<p>699010902 <a href="http://twitter.com/urbansheep/statuses/699010902">🐠</a></p>

```

## src/content/blog/26137412.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Фил, в этом и вопрос. :) Если задумано, пусть. ..." New: "702929052..."

```diff
diff --git a/src/content/blog/26137412.md b/src/content/blog/26137412.md
index 5fe94e5..37aebae 100644
--- a/src/content/blog/26137412.md
+++ b/src/content/blog/26137412.md
@@ -1,9 +1,12 @@
 ---
 id: 26137412
-form: link
+form: regular
 date: 2008-02-12 13:43:01
 tumblr: "https://untitled.urbansheep.com/post/26137412"
-title: "702929052"
-linkurl: http://twitter.com/urbansheep/statuses/702929052
+title:
+tags:
+    - твиты
 ---
-<p>Фил, в этом и вопрос. :) Если задумано, пусть. Если нет - тем смешнее. &lsquo;Жена на жуке, а себе таракана взял&rsquo;, ага.</p>
+
+
+<p>702929052 <a href="http://twitter.com/urbansheep/statuses/702929052">🐠</a></p>

```

## src/content/blog/26137413.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Ночью нечаянно засиделась до 4 утра за биошоком..." New: "702916062..."

```diff
diff --git a/src/content/blog/26137413.md b/src/content/blog/26137413.md
index 874f56f..50e2bd9 100644
--- a/src/content/blog/26137413.md
+++ b/src/content/blog/26137413.md
@@ -1,9 +1,12 @@
 ---
 id: 26137413
-form: link
+form: regular
 date: 2008-02-12 13:43:01
 tumblr: "https://untitled.urbansheep.com/post/26137413"
-title: "702916062"
-linkurl: http://twitter.com/urbansheep/statuses/702916062
+title:
+tags:
+    - твиты
 ---
-<p>Ночью нечаянно засиделась до 4 утра за биошоком. Во-первых, он работает на 1280 в полную силу, во-вторых, он не отпускает!</p>
+
+
+<p>702916062 <a href="http://twitter.com/urbansheep/statuses/702916062">🐠</a></p>

```

## src/content/blog/26137414.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>К вопросу о брендинге: интересно, парни из мест..." New: "702896982..."

```diff
diff --git a/src/content/blog/26137414.md b/src/content/blog/26137414.md
index f46de81..ca2f2fd 100644
--- a/src/content/blog/26137414.md
+++ b/src/content/blog/26137414.md
@@ -1,9 +1,12 @@
 ---
 id: 26137414
-form: link
+form: regular
 date: 2008-02-12 13:43:01
 tumblr: "https://untitled.urbansheep.com/post/26137414"
-title: "702896982"
-linkurl: http://twitter.com/urbansheep/statuses/702896982
+title:
+tags:
+    - твиты
 ---
-<p>К вопросу о брендинге: интересно, парни из местных дилеров Хендая понимают, что внедорожник Terracan лучше было переназвать. Или так и з &hellip;</p>
+
+
+<p>702896982 <a href="http://twitter.com/urbansheep/statuses/702896982">🐠</a></p>

```

## src/content/blog/26324648.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Мне нужен этот чертов сервис дейтинга для социо..." New: "Дейтинг для социопатов..."

```diff
diff --git a/src/content/blog/26324648.md b/src/content/blog/26324648.md
index 25b5dfa..1c35873 100644
--- a/src/content/blog/26324648.md
+++ b/src/content/blog/26324648.md
@@ -1,9 +1,12 @@
 ---
 id: 26324648
-form: link
+form: regular
 date: 2008-02-14 16:58:00
 tumblr: "https://untitled.urbansheep.com/post/26324648"
-title: "Дейтинг для социопатов"
-linkurl: http://twitter.com/urbansheep/statuses/711388852
+title:
+tags:
+    - твиты
 ---
-<p>Мне нужен этот чертов сервис дейтинга для социопатов. Чтобы не держать адресную книгу в голове и запускать пинг наверняка.</p>
+
+
+<p>Дейтинг для социопатов <a href="http://twitter.com/urbansheep/statuses/711388852">🐠</a></p>

```

## src/content/blog/26335749.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>На Афише запустили новую тему: видео. Люди из р..." New: "Афиша Видео..."

```diff
diff --git a/src/content/blog/26335749.md b/src/content/blog/26335749.md
index 5b09184..8f89d7c 100644
--- a/src/content/blog/26335749.md
+++ b/src/content/blog/26335749.md
@@ -1,13 +1,12 @@
 ---
 id: 26335749
-form: link
+form: regular
 date: 2008-02-14 19:32:00
 tumblr: "https://untitled.urbansheep.com/post/26335749"
-title: "Афиша Видео"
-linkurl: http://twitter.com/urbansheep/statuses/711842572
+title:
 tags:
-    - про работу
     - твиты
-
 ---
-<p>На Афише запустили новую тему: видео. Люди из редакции рассказывают о всяком странном, иногда об интересном. Смотреть: <a href="http://b23.ru/nzh">http://b23.ru/nzh</a></p>
+
+
+<p>Афиша Видео <a href="http://twitter.com/urbansheep/statuses/711842572">🐠</a></p>

```

## src/content/blog/26394389.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>То, что мне сейчас нравится, говорят теги в лас..." New: "Alt-country..."

```diff
diff --git a/src/content/blog/26394389.md b/src/content/blog/26394389.md
index e1e7522..7ed8fbc 100644
--- a/src/content/blog/26394389.md
+++ b/src/content/blog/26394389.md
@@ -1,9 +1,12 @@
 ---
 id: 26394389
-form: link
+form: regular
 date: 2008-02-15 11:25:00
 tumblr: "https://untitled.urbansheep.com/post/26394389"
-title: "Alt-country"
-linkurl: http://twitter.com/urbansheep/statuses/715115502
+title:
+tags:
+    - твиты
 ---
-<p>То, что мне сейчас нравится, говорят теги в ластфм, носит название alt-country (!) и americana. Тогда всё встает на свои места&hellip;</p>
+
+
+<p>Alt-country <a href="http://twitter.com/urbansheep/statuses/715115502">🐠</a></p>

```

## src/content/blog/26422760.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Про значение фокусировки интерфейсов: читать по..." New: "Подписки в телефоне..."

```diff
diff --git a/src/content/blog/26422760.md b/src/content/blog/26422760.md
index 65e350c..8808595 100644
--- a/src/content/blog/26422760.md
+++ b/src/content/blog/26422760.md
@@ -1,9 +1,12 @@
 ---
 id: 26422760
-form: link
+form: regular
 date: 2008-02-15 19:25:00
 tumblr: "https://untitled.urbansheep.com/post/26422760"
-title: "Подписки в телефоне"
-linkurl: http://twitter.com/urbansheep/statuses/716420582
+title:
+tags:
+    - твиты
 ---
-<p>Про значение фокусировки интерфейсов: читать подписки в ридере через телефон более эффективно. Меньше выбор, меньше отвлечений.</p>
+
+
+<p>Подписки в телефоне <a href="http://twitter.com/urbansheep/statuses/716420582">🐠</a></p>

```

## src/content/blog/3263708.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>В метро играет ретро. «Край родной, навек любим..." New: "В метро играет ретро. «Край родной, навек любимый»..."

```diff
diff --git a/src/content/blog/3263708.md b/src/content/blog/3263708.md
index ebbddeb..a5b9a7d 100644
--- a/src/content/blog/3263708.md
+++ b/src/content/blog/3263708.md
@@ -6,12 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/3263708"
 title:
 tags:
     - твиты
-    - удивительные факты
-    - песни и пляски
-
 ---
 
-<p>В метро играет ретро. «Край родной, навек любимый» в исполнении хора мальчиков-зайчиков, что-то патефонное из 40-х.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/98710842">Twitter / urbansheep</a>)</p>
 
+<p>В метро играет ретро. «Край родной, навек любимый» в исполнении хора мальчиков-зайчиков, что-то патефонное из 40-х.</p> <p> <a href="http://twitter.com/urbansheep/statuses/98710842">¶</a></p>

```

## src/content/blog/3567328.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Придумали вчера с медузой очередное безумие. Ог..." New: "Придумали вчера с медузой очередное безумие. Огром..."

```diff
diff --git a/src/content/blog/3567328.md b/src/content/blog/3567328.md
index 76b6c81..ceb190f 100644
--- a/src/content/blog/3567328.md
+++ b/src/content/blog/3567328.md
@@ -6,11 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/3567328"
 title:
 tags:
     - твиты
-    - Медуза
-
 ---
 
-<p>Придумали вчера с медузой очередное безумие. Огромное, интересное и живущее почти само по себе.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/105306592">Twitter / urbansheep</a>)</p>
 
+<p>Придумали вчера с медузой очередное безумие. Огромное, интересное и живущее почти само по себе.</p> <p> <a href="http://twitter.com/urbansheep/statuses/105306592">¶</a></p>

```

## src/content/blog/3588420.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Степа рассказывает отделу про посещенные конфер..." New: "Степа рассказывает отделу про посещенные конферы з..."

```diff
diff --git a/src/content/blog/3588420.md b/src/content/blog/3588420.md
index 41b115d..2c05b21 100644
--- a/src/content/blog/3588420.md
+++ b/src/content/blog/3588420.md
@@ -6,11 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/3588420"
 title:
 tags:
     - твиты
-    - Афиша
-
 ---
 
-<p>Степа рассказывает отделу про посещенные конферы за 2 месяца. «Музыкальное направление R&amp;D», и другое веселье.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/105725012">Twitter / urbansheep</a>)</p>
 
+<p>Степа рассказывает отделу про посещенные конферы за 2 месяца. «Музыкальное направление R&amp;D», и другое веселье.</p> <p> <a href="http://twitter.com/urbansheep/statuses/105725012">¶</a></p>

```

## src/content/blog/3638132.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>У них тут очередь на входе в ГМИИ длиннее, чем ..." New: "У них тут очередь на входе в ГМИИ длиннее, чем в м..."

```diff
diff --git a/src/content/blog/3638132.md b/src/content/blog/3638132.md
index db03e35..36692fb 100644
--- a/src/content/blog/3638132.md
+++ b/src/content/blog/3638132.md
@@ -6,10 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/3638132"
 title:
 tags:
     - твиты
-
 ---
 
-<p>У них тут очередь на входе в ГМИИ длиннее, чем в мавзолей раньше.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/106916182">Twitter / urbansheep</a>)</p>
 
+<p>У них тут очередь на входе в ГМИИ длиннее, чем в мавзолей раньше.</p> <p> <a href="http://twitter.com/urbansheep/statuses/106916182">¶</a></p>

```

## src/content/blog/3642588.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Модильяни удивительно разный и очень интересно ..." New: "Модильяни удивительно разный и очень интересно мен..."

```diff
diff --git a/src/content/blog/3642588.md b/src/content/blog/3642588.md
index 279545d..a879b80 100644
--- a/src/content/blog/3642588.md
+++ b/src/content/blog/3642588.md
@@ -6,10 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/3642588"
 title:
 tags:
     - твиты
-
 ---
 
-<p>Модильяни удивительно разный и очень интересно меняется в разные периоды. Highlights в хрестоматиях не передают этой &ldquo;различности&rdquo; во всей полноте.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/107002192">Twitter / urbansheep</a>)</p>
 
+<p>Модильяни удивительно разный и очень интересно меняется в разные периоды. Highlights в хрестоматиях не передают этой &ldquo;различности&rdquo; во всей полноте.</p> <p> <a href="http://twitter.com/urbansheep/statuses/107002192">¶</a></p>

```

## src/content/blog/37425795512.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Всё правда. • Be sure to hug your introverts to..." New: "How to Live with Introverts by *SVeidt on deviantA..."

```diff
diff --git a/src/content/blog/37425795512.md b/src/content/blog/37425795512.md
index c4747ff..09da1f6 100644
--- a/src/content/blog/37425795512.md
+++ b/src/content/blog/37425795512.md
@@ -1,20 +1,12 @@
 ---
 id: 37425795512
-form: link
+form: regular
 date: 2012-12-08 01:45:00
 tumblr: "https://untitled.urbansheep.com/post/37425795512"
-title: "How to Live with Introverts by *SVeidt on deviantART"
-linkurl: http://sveidt.deviantart.com/art/How-to-Live-with-Introverts-291305760
+title:
 tags:
-    - правила жизни социопата
-    - ссылки
-    - комиксы
-    - о хорошем
-    - обнимать
-    - потрогай меня не бойся
-    - психология
-    - роскошь человеческого общения
-    - что нужно для счастья
-
+    - твиты
 ---
-<p>Всё правда. • Be sure to hug your introverts today! (With permission, of course)</p>
+
+
+<p>How to Live with Introverts by *SVeidt on deviantART <a href="http://sveidt.deviantart.com/art/How-to-Live-with-Introverts-291305760">🐠</a></p>

```

## src/content/blog/42020947262.md
**Issue:** STRUCTURE_LOSS: Multiple paragraphs collapsed into one.

```diff
diff --git a/src/content/blog/42020947262.md b/src/content/blog/42020947262.md
index 3aaccb0..60451b0 100644
--- a/src/content/blog/42020947262.md
+++ b/src/content/blog/42020947262.md
@@ -1,26 +1,12 @@
 ---
 id: 42020947262
-form: link
+form: regular
 date: 2013-02-01 18:00:00
 tumblr: "https://untitled.urbansheep.com/post/42020947262"
-title: "An impresario of scientists"
-linkurl: http://www.thesmartset.com/article/article06021001.aspx
+title:
 tags:
-    - ссылки
-    - вездесущий маркетинг
-    - рассказывание историй
-
+    - твиты
 ---
-<blockquote><div>On <a href="http://www.thesmartset.com/article/article06021001.aspx">Jacques-Yves Cousteau</a>, adventuremaker:
-
-<blockquote><div>Adventure is also the perfect pretense to get people on your fantasy train. Exploration involves a certain amount of guesswork and a whole lot of flimflam, so explorers need to wrap themselves in a cozy blanket of believers. To do so, the explorer must be irresistible. The Shackletons and Scotts were ringmasters of the first order. Cousteau too was damn good at making people believe his vision. “I am not a scientist,” Cousteau told The Christian Science Monitor in 1986. “I am, rather, an impresario of scientists.”</div></blockquote>
-
-<div class="note">
-    <p>“<i>We enjoy imaginative experiences because at some level we don’t distinguish them from real ones</i>.” —<a href="http://chronicle.com/article/The-Pleasures-of-Imagination/65678">The Pleasures of Imagination</a></p>
-</div>
-
-<p><a href="http://en.wikipedia.org/wiki/Jacques-Yves_Cousteau#Television_Series">Television</a> is how I know Cousteau. Growing up, I saw him as one of the idyllic explorers. Fraught in a landlocked state, I adventured through him and his sea. In Stefany Anne Golberg’s words, he “made exploration accessible.” And Stefany again:</p>
 
-<blockquote><div>[T]he single most exciting part of exploration — exploring is incomplete.</div></blockquote>
 
-<p>One week from today would have been Cousteau’s 100th birthday. And decades after moving on from that television series, I’m happy to report that my own expeditions are far from complete.</p></div></blockquote>
+<p>An impresario of scientists <a href="http://www.thesmartset.com/article/article06021001.aspx">🐠</a></p>

```

## src/content/blog/4682183.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Судя по недоступности, медуза сел где-то под ка..." New: "Судя по недоступности, медуза сел где-то под камне..."

```diff
diff --git a/src/content/blog/4682183.md b/src/content/blog/4682183.md
index 5d8c036..d5c0a5d 100644
--- a/src/content/blog/4682183.md
+++ b/src/content/blog/4682183.md
@@ -6,11 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/4682183"
 title:
 tags:
     - твиты
-    - Медуза
-
 ---
 
-<p>Судя по недоступности, медуза сел где-то под камнем и щемится&hellip;</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/129224862">Twitter / urbansheep</a>)</p>
 
+<p>Судя по недоступности, медуза сел где-то под камнем и щемится&hellip;</p> <p> <a href="http://twitter.com/urbansheep/statuses/129224862">¶</a></p>

```

## src/content/blog/4896575.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>отвык заряжать технику. Кпк не стоял в крэддле ..." New: "отвык заряжать технику. Кпк не стоял в крэддле нед..."

```diff
diff --git a/src/content/blog/4896575.md b/src/content/blog/4896575.md
index 337634a..252e6f3 100644
--- a/src/content/blog/4896575.md
+++ b/src/content/blog/4896575.md
@@ -4,7 +4,9 @@ form: regular
 date: 2007-07-04 10:02:38
 tumblr: "https://untitled.urbansheep.com/post/4896575"
 title:
+tags:
+    - твиты
 ---
 
-<p>отвык заряжать технику. Кпк не стоял в крэддле неделю (14% заряда), телефон - дня три (21%). безответственность и спящий контролёр. (via <a href="http://twitter.com/urbansheep/statuses/133589192">¶</a>)</p>
 
+<p>отвык заряжать технику. Кпк не стоял в крэддле неделю (14% заряда), телефон - дня три (21%). безответственность и спящий контролёр.  <a href="http://twitter.com/urbansheep/statuses/133589192">☭</a></p>

```

## src/content/blog/5546443.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Два дня до релиза. Во всем здании Афиши выключи..." New: "Два дня до релиза. Во всем здании Афиши выключили ..."

```diff
diff --git a/src/content/blog/5546443.md b/src/content/blog/5546443.md
index d17a921..79a5ed7 100644
--- a/src/content/blog/5546443.md
+++ b/src/content/blog/5546443.md
@@ -5,13 +5,8 @@ date: 2007-07-12 11:18:00
 tumblr: "https://untitled.urbansheep.com/post/5546443"
 title:
 tags:
-    - Афиша
     - твиты
-    - про работу
-
 ---
 
-<p>Два дня до релиза. Во всем здании Афиши выключили электричество.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/146134532">Twitter / urbansheep</a>)</p>
 
+<p>Два дня до релиза. Во всем здании Афиши выключили электричество.</p> <p> <a href="http://twitter.com/urbansheep/statuses/146134532">¶</a></p>

```

## src/content/blog/5550076.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Степанов: «Ещё эта сцена, блядь, 8-тонная, кото..." New: "Степанов: «Ещё эта сцена, блядь, 8-тонная, которая..."

```diff
diff --git a/src/content/blog/5550076.md b/src/content/blog/5550076.md
index b19d349..1505563 100644
--- a/src/content/blog/5550076.md
+++ b/src/content/blog/5550076.md
@@ -5,14 +5,8 @@ date: 2007-07-12 12:36:00
 tumblr: "https://untitled.urbansheep.com/post/5550076"
 title: "146153132"
 tags:
-    - Афиша
     - твиты
-    - цитаты
-    - про работу
-
 ---
 
-<p>Степанов: «Ещё эта сцена, блядь, 8-тонная, которая никуда не лезет!» Пикник Афиши 28-го июля.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/146153132">Twitter / urbansheep</a>)</p>
 
+<p>Степанов: «Ещё эта сцена, блядь, 8-тонная, которая никуда не лезет!» Пикник Афиши 28-го июля.</p> <p> <a href="http://twitter.com/urbansheep/statuses/146153132">¶</a></p>

```

## src/content/blog/5550077.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Медуза: «Разница во времени с Маунтин Вью у нас..." New: "Медуза: «Разница во времени с Маунтин Вью у нас со..."

```diff
diff --git a/src/content/blog/5550077.md b/src/content/blog/5550077.md
index 0847eec..a01daa1 100644
--- a/src/content/blog/5550077.md
+++ b/src/content/blog/5550077.md
@@ -6,13 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/5550077"
 title:
 tags:
     - твиты
-    - Медуза
-    - цитаты
-    - удивительные факты
-
 ---
 
-<p>Медуза: «Разница во времени с Маунтин Вью у нас составляет от полутора дней до недели.» Будни транснациональных корпораций&hellip;</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/146150542">Twitter / urbansheep</a>)</p>
 
+<p>Медуза: «Разница во времени с Маунтин Вью у нас составляет от полутора дней до недели.» Будни транснациональных корпораций&hellip;</p> <p> <a href="http://twitter.com/urbansheep/statuses/146150542">¶</a></p>

```

## src/content/blog/6498415.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>«Ты пропустил службу и всё остальное. Но поброс..." New: "«Ты пропустил службу и всё остальное. Но побросать..."

```diff
diff --git a/src/content/blog/6498415.md b/src/content/blog/6498415.md
index 32b3342..a0b5efc 100644
--- a/src/content/blog/6498415.md
+++ b/src/content/blog/6498415.md
@@ -5,11 +5,9 @@ date: 2007-07-23 11:58:00
 tumblr: "https://untitled.urbansheep.com/post/6498415"
 title: "Побросать землю лопатой тебе ещё оставили"
 tags:
-    - Нил Гейман
-    - цитаты
-
+    - твиты
 ---
 
-<p>«Ты пропустил службу и всё остальное. Но побросать землю лопатой тебе ещё оставили.»</p>
-<p>Похороним папу, порвем пару баянов? <small>(via <a href="http://twitter.com/urbansheep/statuses/163629382">twitter/urbansheep</a>)</small></p>
 
+<p>«Ты пропустил службу и всё остальное. Но побросать землю лопатой тебе ещё оставили.»</p>
+<p>Похороним папу, порвем пару баянов? <small></small> <a href="http://twitter.com/urbansheep/statuses/163629382">¶</a></p>

```

## src/content/blog/6502226.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Моё: «Много лет меня мучает вопрос. Почему дерв..." New: "Моё: «Много лет меня мучает вопрос. Почему дервиш-..."

```diff
diff --git a/src/content/blog/6502226.md b/src/content/blog/6502226.md
index ba0ff5c..406321f 100644
--- a/src/content/blog/6502226.md
+++ b/src/content/blog/6502226.md
@@ -4,9 +4,9 @@ form: regular
 date: 2007-07-23 12:10:00
 tumblr: "https://untitled.urbansheep.com/post/6502226"
 title: "Почему дервиш-терминал похож на аэропорт? Или на стальной шар?"
+tags:
+    - твиты
 ---
 
-<p>Моё: «Много лет меня мучает вопрос. Почему дервиш-терминал похож на аэропорт? Или на стальной шар?»</p>
-
-<p>Про аэропорт расскажу, когда придумаю. <small>(via <a href="http://twitter.com/urbansheep/statuses/163712912">twitter/urbansheep</a>)</small></p>
 
+<p>Моё: «Много лет меня мучает вопрос. Почему дервиш-терминал похож на аэропорт? Или на стальной шар?»</p> <p>Про аэропорт расскажу, когда придумаю. <small></small> <a href="http://twitter.com/urbansheep/statuses/163712912">¶</a></p>

```

## src/content/blog/6502227.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Похожее у Стивенсона про кого-то: «Если бы он т..." New: "Похожее у Стивенсона про кого-то: «Если бы он толь..."

```diff
diff --git a/src/content/blog/6502227.md b/src/content/blog/6502227.md
index 4ba5222..6989b8a 100644
--- a/src/content/blog/6502227.md
+++ b/src/content/blog/6502227.md
@@ -5,10 +5,8 @@ date: 2007-07-23 11:43:00
 tumblr: "https://untitled.urbansheep.com/post/6502227"
 title: "Если бы он только писал больше!"
 tags:
-    - цитаты
-    - Нил Стивенсон
-
+    - твиты
 ---
 
-<p>Похожее у Стивенсона про кого-то: «Если бы он только писал больше! А приходится корячиться и самому писать то, что интересно будет читать.» <small>(via&nbsp;<a href="http://twitter.com/urbansheep/statuses/163682092">twitter/urbansheep</a>)</small></p>
 
+<p>Похожее у Стивенсона про кого-то: «Если бы он только писал больше! А приходится корячиться и самому писать то, что интересно будет читать.» <small></small> <a href="http://twitter.com/urbansheep/statuses/163682092">¶</a></p>

```

## src/content/blog/6502228.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Почти всю жизнь я искал «центры событий», но мн..." New: "Почти всю жизнь я искал «центры событий», но мне н..."

```diff
diff --git a/src/content/blog/6502228.md b/src/content/blog/6502228.md
index 4cd368d..2513d05 100644
--- a/src/content/blog/6502228.md
+++ b/src/content/blog/6502228.md
@@ -6,10 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/6502228"
 title: "Почти всю жизнь я искал «центры событий»"
 tags:
     - твиты
-
 ---
 
-<p>Почти всю жизнь я искал «центры событий», но мне не нравилось то, что там происходит. Оказалось, что события проще всего запускать самому&hellip;</p>
-
-<p><small>(via&nbsp;<a href="http://twitter.com/urbansheep/statuses/163666662">twitter/urbansheep</a>)</small></p>
 
+<p>Почти всю жизнь я искал «центры событий», но мне не нравилось то, что там происходит. Оказалось, что события проще всего запускать самому&hellip;</p> <p><small></small> <a href="http://twitter.com/urbansheep/statuses/163666662">¶</a></p>

```

## src/content/blog/6714615.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Пицца и коктейль из клюквенного морса и содовой..." New: "Пицца и коктейль из клюквенного морса и содовой со..."

```diff
diff --git a/src/content/blog/6714615.md b/src/content/blog/6714615.md
index 3197f95..8a50fef 100644
--- a/src/content/blog/6714615.md
+++ b/src/content/blog/6714615.md
@@ -6,12 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/6714615"
 title:
 tags:
     - твиты
-    - о вкусной и здоровой пище
-    - о хорошем
-
 ---
 
-<p>Пицца и коктейль из клюквенного морса и содовой со льдом. И Гейман. Так жизнь ещё немного лучше. Мяу.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/167552982">Twitter / urbansheep</a>)</p>
 
+<p>Пицца и коктейль из клюквенного морса и содовой со льдом. И Гейман. Так жизнь ещё немного лучше. Мяу.</p> <p> <a href="http://twitter.com/urbansheep/statuses/167552982">¶</a></p>

```

## src/content/blog/7493861.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Правило примирения: дай красивый способ сдаться..." New: "Правило примирения: дай красивый способ сдаться. Н..."

```diff
diff --git a/src/content/blog/7493861.md b/src/content/blog/7493861.md
index 9ad4d53..6143a2d 100644
--- a/src/content/blog/7493861.md
+++ b/src/content/blog/7493861.md
@@ -5,14 +5,8 @@ date: 2007-08-02 21:42:00
 tumblr: "https://untitled.urbansheep.com/post/7493861"
 title:
 tags:
-    - про общение
-    - роскошь человеческого общения
     - твиты
-    - правила жизни социопата
-
 ---
 
-<p>Правило примирения: дай красивый способ сдаться. Не бей ради принципа, не зажимай в угол. Играй вдвоем, а не против партнера, не закрывай пути.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/182953192">Twitter / urbansheep</a>)</p>
 
+<p>Правило примирения: дай красивый способ сдаться. Не бей ради принципа, не зажимай в угол. Играй вдвоем, а не против партнера, не закрывай пути.</p> <p> <a href="http://twitter.com/urbansheep/statuses/182953192">¶</a></p>

```

## src/content/blog/7493862.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Правило хорошей беседы: скажи больше. Скажи на ..." New: "Правило хорошей беседы: скажи больше. Скажи на фра..."

```diff
diff --git a/src/content/blog/7493862.md b/src/content/blog/7493862.md
index 90fc0b5..36f7892 100644
--- a/src/content/blog/7493862.md
+++ b/src/content/blog/7493862.md
@@ -5,13 +5,8 @@ date: 2007-08-02 21:37:00
 tumblr: "https://untitled.urbansheep.com/post/7493862"
 title:
 tags:
-    - роскошь человеческого общения
     - твиты
-    - правила жизни социопата
-
 ---
 
-<p>Правило хорошей беседы: скажи больше. Скажи на фразу, на реплику больше, чем достаточно. Give more. Do extra. Overdeliver.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/182946062">Twitter / urbansheep</a>)</p>
 
+<p>Правило хорошей беседы: скажи больше. Скажи на фразу, на реплику больше, чем достаточно. Give more. Do extra. Overdeliver.</p> <p> <a href="http://twitter.com/urbansheep/statuses/182946062">¶</a></p>

```

## src/content/blog/7493863.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Леся: «опять в твиттер пишешь? Мало того, что м..." New: "Леся: «опять в твиттер пишешь? Мало того, что меня..."

```diff
diff --git a/src/content/blog/7493863.md b/src/content/blog/7493863.md
index ac19a2e..ffd8807 100644
--- a/src/content/blog/7493863.md
+++ b/src/content/blog/7493863.md
@@ -5,12 +5,8 @@ date: 2007-08-02 21:35:00
 tumblr: "https://untitled.urbansheep.com/post/7493863"
 title:
 tags:
-    - Олеся
     - твиты
-
 ---
 
-<p>Леся: «опять в твиттер пишешь? Мало того, что меня подсадил на эту заразу, так ещё и сам сидишь!» Обожаю. :)</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/182941252">Twitter / urbansheep</a>)</p>
 
+<p>Леся: «опять в твиттер пишешь? Мало того, что меня подсадил на эту заразу, так ещё и сам сидишь!» Обожаю. :)</p> <p> <a href="http://twitter.com/urbansheep/statuses/182941252">¶</a></p>

```

## src/content/blog/7502770.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>..." New: "..."

```diff
diff --git a/src/content/blog/7502770.md b/src/content/blog/7502770.md
index 87c6e4b..3d9c169 100644
--- a/src/content/blog/7502770.md
+++ b/src/content/blog/7502770.md
@@ -5,12 +5,8 @@ date: 2007-08-02 23:37:00
 tumblr: "https://untitled.urbansheep.com/post/7502770"
 title: "Посмотрел первую серию House M.D. Очень славный. :) 24 показался поскучнее."
 tags:
-    - letmeshowyou
     - твиты
-    - "24"
-    - House MD
-
 ---
 
-<p>(via <a href="http://twitter.com/urbansheep/statuses/183131412">Twitter / urbansheep</a>)</p>
 
+<p> <a href="http://twitter.com/urbansheep/statuses/183131412">¶</a></p>

```

## src/content/blog/7507539.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Леся: «зая, меня пугает, что когда я с тобой вс..." New: "Леся: «зая, меня пугает, что когда я с тобой встре..."

```diff
diff --git a/src/content/blog/7507539.md b/src/content/blog/7507539.md
index 9caf054..ebc8542 100644
--- a/src/content/blog/7507539.md
+++ b/src/content/blog/7507539.md
@@ -5,12 +5,8 @@ date: 2007-08-02 23:56:00
 tumblr: "https://untitled.urbansheep.com/post/7507539"
 title:
 tags:
-    - Олеся
     - твиты
-
 ---
 
-<p>Леся: «зая, меня пугает, что когда я с тобой встречаюсь, я на удивление хорошо выгляжу. Словно организм из последних сил что-то пытается&hellip;»</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/183157682">Twitter / urbansheep</a>)</p>
 
+<p>Леся: «зая, меня пугает, что когда я с тобой встречаюсь, я на удивление хорошо выгляжу. Словно организм из последних сил что-то пытается&hellip;»</p> <p> <a href="http://twitter.com/urbansheep/statuses/183157682">¶</a></p>

```

## src/content/blog/7544372.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Леся: «да, зая, на склоне лет из нас с тобой об..." New: "Леся: «да, зая, на склоне лет из нас с тобой обоих..."

```diff
diff --git a/src/content/blog/7544372.md b/src/content/blog/7544372.md
index ce9fbd4..52dfeed 100644
--- a/src/content/blog/7544372.md
+++ b/src/content/blog/7544372.md
@@ -5,12 +5,8 @@ date: 2007-08-03 09:35:00
 tumblr: "https://untitled.urbansheep.com/post/7544372"
 title:
 tags:
-    - Олеся
     - твиты
-
 ---
 
-<p>Леся: «да, зая, на склоне лет из нас с тобой обоих получатся прекрасные family therapists!»</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/183962772">Twitter / urbansheep</a>)</p>
 
+<p>Леся: «да, зая, на склоне лет из нас с тобой обоих получатся прекрасные family therapists!»</p> <p> <a href="http://twitter.com/urbansheep/statuses/183962772">¶</a></p>

```

## src/content/blog/8058584.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Четвёртый сезон X-Files начался <p>..." New: "Четвёртый сезон X-Files начался..."

```diff
diff --git a/src/content/blog/8058584.md b/src/content/blog/8058584.md
index 852aefb..d280f2d 100644
--- a/src/content/blog/8058584.md
+++ b/src/content/blog/8058584.md
@@ -5,12 +5,8 @@ date: 2007-08-08 22:15:00
 tumblr: "https://untitled.urbansheep.com/post/8058584"
 title:
 tags:
-    - letmeshowyou
     - твиты
-
 ---
 
-<p>Четвёртый сезон X-Files начался&hellip;</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/194583492">Twitter / urbansheep</a>)</p>
 
+<p>Четвёртый сезон X-Files начался&hellip;</p> <p> <a href="http://twitter.com/urbansheep/statuses/194583492">¶</a></p>

```

## src/content/blog/8792097.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Пожалуй, я готов поставить сотню баксов на то, ..." New: "Пожалуй, я готов поставить сотню баксов на то, что..."

```diff
diff --git a/src/content/blog/8792097.md b/src/content/blog/8792097.md
index 743748b..1d7f5fb 100644
--- a/src/content/blog/8792097.md
+++ b/src/content/blog/8792097.md
@@ -5,13 +5,8 @@ date: 2007-08-16 12:20:00
 tumblr: "https://untitled.urbansheep.com/post/8792097"
 title: "Про Гугл и трёхмерные вселенные"
 tags:
-    - неверные прогнозы
     - твиты
-    - Google
-
 ---
 
-<p>Пожалуй, я готов поставить сотню баксов на то, что в течении 3 лет гугл купит линденлаб, и интегр5т СЛ и GEarth. Что после этого начнеца&hellip;</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/208804182">Twitter / urbansheep</a>)</p>
 
+<p>Пожалуй, я готов поставить сотню баксов на то, что в течении 3 лет гугл купит линденлаб, и интегр5т СЛ и GEarth. Что после этого начнеца&hellip;</p> <p> <a href="http://twitter.com/urbansheep/statuses/208804182">¶</a></p>

```

## src/content/blog/8941754.md
**Issue:** CONTENT_LOSS: Body content seems to have been replaced by title or lost. Old: "<p>Неделя установки окон. Спим почти на полу, комп..." New: "Неделя установки окон. Спим почти на полу, компьют..."

```diff
diff --git a/src/content/blog/8941754.md b/src/content/blog/8941754.md
index c48c860..2ecb298 100644
--- a/src/content/blog/8941754.md
+++ b/src/content/blog/8941754.md
@@ -6,11 +6,7 @@ tumblr: "https://untitled.urbansheep.com/post/8941754"
 title:
 tags:
     - твиты
-    - дом родной
-
 ---
 
-<p>Неделя установки окон. Спим почти на полу, компьютеры под пленкой с ост.мебелью, со мной только ноут, до xfiles не добраться. Абстиненция.</p>
-
-<p>(via <a href="http://twitter.com/urbansheep/statuses/211482932">Twitter / urbansheep</a>)</p>
 
+<p>Неделя установки окон. Спим почти на полу, компьютеры под пленкой с ост.мебелью, со мной только ноут, до xfiles не добраться. Абстиненция.</p> <p> <a href="http://twitter.com/urbansheep/statuses/211482932">¶</a></p>

```

