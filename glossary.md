# راهنمای سبک و واژه‌نامه یکپارچه — کتاب صدصفحه‌ای یادگیری ماشین

این راهنما مرجع مشترک ترجمه و ویراستاری تمام فصل‌های کتاب **«کتاب صدصفحه‌ای یادگیری ماشین»** (اثر آندری بورکوف) است. هدف ما یک کتاب فارسی روان، جذاب، خوش‌خوان و بامعنی است — نه ترجمه‌ی ماشینی و خشک.

---

## ۱. لحن و سبک نگارش

- **لحن:** صمیمی اما حرفه‌ای، دقیق، موجز و بامعنی؛ نزدیک به لحن هوشمندانه و مستقیم آندری بورکوف در متن اصلی.
- **پرهیز از ترجمه ماشینی:** جمله‌های طولانی انگلیسی را به جمله‌های طبیعی و روان فارسی بشکنید. از فعل‌های خشک مثل «می‌باشد»، «انجام می‌پذیرد»، «لازم به ذکر است که» پرهیز کنید؛ به‌جای آن‌ها از «است»، «می‌شود»، «این یعنی»، «به‌بیان ساده»، «نکته‌اش اینجاست» استفاده کنید.
- **نیم‌فاصله (ZWNJ):** در تمام واژگان مرکب، پیشوندها و پسوندها رعایت شود (`می‌شود`، `نمی‌تواند`، `برنامه‌نویسی`، `الگوریتم‌های`، `داده‌های`، `مدل‌های`، `ویژگی‌ها`، `پیشنهادها`، `خروجی‌های`).
- **شروع تمام پاراگراف‌ها و بولت‌ها با واژه‌ی فارسی:** جهت حفظ راست‌چین بودن بی‌نقص (BiDi)، هیچ پاراگراف، عنوان، یا مورد لیست را با کلمه‌ی انگلیسی یا فرمول شروع نکنید. مثلاً به‌جای `• ReLU رایج‌ترین…` بنویسید `• تابع <bdi dir="ltr">ReLU</bdi> رایج‌ترین…`.
- **نشانه‌گذاری فارسی:** ویرگول فارسی `،`، نقطه‌ویرگول `؛`، علامت سؤال `؟`، گیومه‌ی فارسی `«…»`. اعداد داخل متن فارسی و شماره فصل‌ها و شکل‌ها فارسی باشد (`۱، ۲، ۳…`)، اما داخل فرمول‌های ریاضی، کدهای پایتون، و کنار اصطلاحات انگلیسی (`F1`، `L2`، `k-means`) از اعداد انگلیسی (`0-9`) استفاده شود.
- **تاکید بر اصطلاحات کلیدی (Bold):** درست مثل کتاب اصلی (پانویس ۱ فصل ۱)، اصطلاحات اصلی کتاب در اولین معرفی با `<strong>...</strong>` مشخص می‌شوند.

---

## ۲. واژگانی که نباید بی‌دلیل ترجمه شوند (نگهداری طبیعی در انگلیسی)

در جامعه تخصصی یادگیری ماشین فارسی، ترجمه‌ی لفظ‌به‌لفظ این کلمات متن را مصنوعی و نامفهوم می‌کند. این واژه‌ها را با `<bdi dir="ltr">...</bdi>` (یا در کد با `<code dir="ltr">...</code>`) به‌صورت طبیعی در جمله به کار ببرید:

- `seed` (هرگز «بذر» ننویسید!)
- `batch`، `mini-batch`، `epoch`
- `dropout`، `batch normalization`
- `softmax`، `sigmoid`، `tanh`، `ReLU`، `leaky ReLU`، `ELU`، `Swish`
- `one-hot encoding` (یا «کدگذاری `one-hot`»)
- `embedding`، `word embedding`، `skip-gram`، `CBOW`، `word2vec`، `GloVe`، `fastText`
- `padding`، `stride`، `pooling`، `max pooling`، `average pooling`
- `hyperparameter` (در اول کتاب می‌توانید «ابَرپارامتر (`hyperparameter`)» معرفی کنید و بعد راحت بنویسید `hyperparameter` یا «ابَرپارامتر»)
- `overfitting` / `underfitting` (در معرفی اول: «بیش‌برازش (`overfitting`)» / «کم‌برازش (`underfitting`)»؛ هرجا لازم است دقیق‌ترین حس را بدهید از خود `overfitting` / `underfitting` استفاده کنید)
- `grid search`، `random search`، `cross-validation`، `bootstrapping`، `bagging`، `boosting`، `stacking`، `gradient boosting`
- `random forest`، `SVM`، `kNN`، `k-means`، `DBSCAN`، `HDBSCAN`، `GMM`، `EM`، `PCA`، `t-SNE`، `UMAP`، `SVD`، `GLM`، `HMM`، `CRF`، `MDP`
- `RNN`، `CNN`، `LSTM`، `GRU`، `MLP`، `seq2seq`، `attention`، `self-attention`، `autoencoder`، `VAE`، `GAN`
- `ROC`، `AUC`، `TPR`، `FPR`، `Precision`، `Recall`، `F1`، `MSE`، `RMSE`، `MAE`، `R²`، `TF-IDF`، `KL divergence`، `big O`
- `pipeline`، `checkpoint`، `framework`، `baseline`، `ensemble` (یا «مدل‌های ترکیبی / `ensemble`»)
- `bias` (مخصوصاً برای جمله‌ی ثابت `b` در `wx + b` و تعادل `bias-variance` — هرگز معادل گمراه‌کننده به کار نبرید؛ یا بنویسید «بایاس (`bias`)»)
- `feature` (به‌جای گیر کردن روی «خصیصه/مشخصه»، از «ویژگی» یا در ترکیب‌های فنی مثل `feature vector` / `feature engineering` به‌شکل طبیعی استفاده کنید)
- نام زبان‌ها، کتابخانه‌ها و ابزارها: `Python`، `NumPy`، `scikit-learn`، `Pandas`، `TensorFlow`، `PyTorch`، `Keras`، `XGBoost`، `LightGBM`، `CatBoost`، `Hadoop`، `Spark`، `MapReduce`، `GPU`، `CPU`، `RAM`، `API`، `URL`، `QR`، `wiki`، `theMLbook.com`
- برچسب‌ها و مثال‌های کدی: `spam`، `not_spam`، `<start>`، `<end>`

---

## ۳. واژه‌نامه یکپارچه اصطلاحات کلیدی

| انگلیسی | فارسی مصوب در این کتاب |
|---|---|
| Machine Learning | یادگیری ماشین |
| Supervised Learning | یادگیری با نظارت (`supervised learning`) |
| Unsupervised Learning | یادگیری بدون نظارت (`unsupervised learning`) |
| Semi-supervised Learning | یادگیری نیمه‌نظارت‌شده (`semi-supervised learning`) |
| Reinforcement Learning | یادگیری تقویتی (`reinforcement learning`) |
| Dataset | دیتاست (`dataset`) |
| Labeled / Unlabeled Example | نمونه‌ی برچسب‌دار / بدون برچسب |
| Training / Validation / Test Set | مجموعه آموزش / اعتبارسنجی / تست |
| Feature Vector | بردار ویژگی (`feature vector`) |
| Label / Class | برچسب (`label`) / کلاس (`class`) |
| Model / Statistical Model | مدل / مدل آماری |
| Training | آموزش (`training`) |
| Hyperplane | ابرصفحه (`hyperplane`) |
| Decision Boundary | مرز تصمیم (`decision boundary`) |
| Margin | حاشیه (`margin`) |
| Generalization | تعمیم‌پذیری (`generalization`) |
| Objective Function | تابع هدف (`objective function`) |
| Loss Function | تابع خطا (`loss function`) |
| Cost Function | تابع هزینه (`cost function`) |
| Empirical Risk | ریسک تجربی (`empirical risk`) |
| Squared Error Loss | خطای مربع (`squared error loss`) |
| Gradient Descent | گرادیان کاهشی (`gradient descent`) |
| Stochastic Gradient Descent (SGD) | گرادیان کاهشی تصادفی (`SGD`) |
| Learning Rate | نرخ یادگیری (`learning rate`) |
| Derivative / Gradient | مشتق / گرادیان |
| Regression / Classification / Clustering | رگرسیون / طبقه‌بندی / خوشه‌بندی |
| Dimensionality Reduction | کاهش بُعد |
| Decision Tree | درخت تصمیم |
| Support Vector Machine (SVM) | ماشین بردار پشتیبان (`SVM`) |
| Kernel / Kernel Trick | کرنل (`kernel`) / ترفند کرنل (`kernel trick`) |
| Support Vector | بردار پشتیبان (`support vector`) |
| Hinge Loss | خطای لولا (`hinge loss`) |
| Logistic Regression | رگرسیون لجستیک |
| Naive Bayes | بیز ساده (`Naive Bayes`) |
| Multilayer Perceptron (MLP) | پرسپترون چندلایه (`MLP`) |
| Neural Network / Deep Learning | شبکه‌ی عصبی / یادگیری عمیق |
| Activation Function | تابع فعال‌سازی |
| Backpropagation | پس‌انتشار خطا (`backpropagation`) |
| Vanishing / Exploding Gradient | محو شدن / انفجار گرادیان |
| Convolution / Filter | کانولوشن (`convolution`) / فیلتر (`filter`) |
| Regularization | منظم‌سازی (`regularization`) |
| Confusion Matrix | ماتریس درهم‌ریختگی (`confusion matrix`) |
| Decision Threshold | آستانه‌ی تصمیم (`decision threshold`) |
| Imbalanced Dataset | دیتاست نامتوازن (`imbalanced`) |
| Outlier / Anomaly | داده‌ی پرت (`outlier`) / ناهنجاری (`anomaly`) |
| Normalization / Standardization | نرمال‌سازی (`normalization`) / استانداردسازی (`standardization`) |
| Missing Value | مقدار گمشده (`missing value`) |
| One-Class Classification | طبقه‌بندی تک‌کلاسه |
| Multi-Label Classification | طبقه‌بندی چندبرچسبی |
| Multiclass Classification | طبقه‌بندی چندکلاسه |
| Transfer Learning | یادگیری انتقالی (`transfer learning`) |
| Metric Learning | یادگیری معیار فاصله (`metric learning`) |
| Learning to Rank | یادگیری رتبه‌بندی (`learning to rank`) |
| Recommender System | سیستم پیشنهاددهنده (`recommender system`) |
| Collaborative Filtering | پالایش مشارکتی (`collaborative filtering`) |
| Content-Based Filtering | پالایش مبتنی بر محتوا |
| Scalar / Vector / Matrix | اسکالر / بردار / ماتریس |
| Transpose / Norm / Dot Product | ترانهاده / نُرم / ضرب داخلی |
| Set / Subset / Intersection / Union | مجموعه / زیرمجموعه / اشتراک / اجتماع |
| Random Variable | متغیر تصادفی |
| Probability Mass Function (PMF) | تابع جرم احتمال (`PMF`) |
| Probability Density Function (PDF) | تابع چگالی احتمال (`PDF`) |
| Expectation / Variance / Covariance | امید ریاضی / واریانس / کوواریانس |
| Normal (Gaussian) Distribution | توزیع نرمال (گاوسی) |
| Likelihood / MLE | درست‌نمایی (`likelihood`) / بیشینه‌ی درست‌نمایی (`MLE`) |
| Prior / Posterior | احتمال پیشین (`prior`) / احتمال پسین (`posterior`) |
| Sample Statistic / Population | آماره‌ی نمونه / جامعه آماری |
| Principal Component Analysis (PCA) | تحلیل مؤلفه‌های اصلی (`PCA`) |
| Centroid | مرکز خوشه (`centroid`) |
| Density Estimation | تخمین چگالی |
| Weak Learner / Strong Learner | یادگیرنده‌ی ضعیف / قوی |
| Handcrafted Features | ویژگی‌های دست‌ساز (`handcrafted features`) |
| Encoder / Decoder / Bottleneck | انکودر (`encoder`) / دیکودر (`decoder`) / گلوگاه (`bottleneck`) |
| Data Leakage | نشت داده (`data leakage`) |
| Concept Drift / Distribution Shift | تغییر مفهوم / تغییر توزیع |
| Time Complexity | پیچیدگی زمانی |
| Generalized Linear Model (GLM) | مدل خطی تعمیم‌یافته (`GLM`) |
| Hidden Markov Model (HMM) | مدل مارکوف پنهان (`HMM`) |

---

## ۴. ساختار استاندارد HTML برای هر فصل

هر فصل در فایل مستقل `book/chapters/XX-name.html` ذخیره می‌شود و فقط محتوای داخلی `<article class="chapter" ...>` را دارد (بدون `<html>`/`<head>`/`<body>`):

```html
<article class="chapter" data-chapter="1" data-title="مقدمه">
  <h1 class="chapter-title"><span class="chapter-num">۱</span> مقدمه</h1>

  <h2 class="section-title"><span class="section-num">1.1</span> یادگیری ماشین چیست؟</h2>
  <p>متن فارسی روان…</p>

  <h3 class="subsection-title"><span class="section-num">1.2.1</span> یادگیری با نظارت</h3>
  <p>در <strong>یادگیری با نظارت</strong><sup class="fn-ref" data-fn="ch1-1">۱</sup>، به مجموعه‌ی…</p>
  <aside class="footnote" id="ch1-1" data-fn-label="۱">در این کتاب هر اصطلاحی که <strong>پررنگ</strong> آمده…</aside>

  <!-- فرمول بلوکی شماره‌دار -->
  <div class="eq-block">
    <div class="eq-math" dir="ltr">\[ f_{\mathbf{w},b}(\mathbf{x}) = \mathbf{w}\mathbf{x} + b \]</div>
    <div class="eq-num">(1)</div>
  </div>

  <!-- فرمول درون‌خطی -->
  <span class="math-inline" dir="ltr">\(x^{(j)}\)</span>

  <!-- اصطلاح انگلیسی درون‌خطی -->
  <bdi dir="ltr" class="en">seed</bdi>

  <!-- شکل کتاب با کپشن فارسی -->
  <figure class="book-figure">
    <img src="assets/images/figures/fig-ch01-01-p011.png" alt="توضیح فارسی شکل" />
    <figcaption><span class="fig-label">شکل ۱:</span> نمونه‌ای از مدل <bdi dir="ltr">SVM</bdi> برای بردارهای ویژگی دوبعدی.</figcaption>
  </figure>

  <!-- کد QR بخش -->
  <div class="qr-block">
    <img src="assets/images/qr/qr-ch01-p008.png" alt="کد QR ویکی کتاب" />
    <p class="qr-caption">برای مطالعه‌ی بیشتر در ویکی همراه کتاب، این کد <bdi dir="ltr">QR</bdi> را اسکن کنید.</p>
  </div>

  <!-- بلوک کد پایتون -->
  <pre class="code-block" dir="ltr"><code>def predict(x, w, b):
    return w * x + b</code></pre>
</article>
```

### نکات فنی حیاتی:
1. **مسیر عکس‌ها:** همیشه دقیقاً از `assets/images/figures/...` و `assets/images/qr/...` استفاده کنید (نام فایل‌ها را عیناً از `fig_manifest.json` و `qr_manifest.json` بردارید).
2. **دقت صددرصدی فرمول‌ها:** متن خام استخراج‌شده از PDF در فرمول‌های ریاضی به‌دلیل انکودینگ فونت‌های `LMRoman`/`LMMath` کاراکترهای ریاضی را به‌هم می‌ریزد (مثلاً `=` به `Ω`، `−` به `≠`، `∑` به `ÿ`، `∈` به `œ` تبدیل می‌شوند). **همیشه** برای هر صفحه دارای فرمول، تصویر رندرشده‌ی همان صفحه را در مسیر `scratch/pdf_pages/pXXX.png` با `read_file` ببینید و فرمول دقیق را به `LaTeX` سالم و استاندارد تبدیل کنید!
3. **هیچ محتوایی نباید حذف یا خلاصه شود:** ترجمه‌ی کامل، دقیق و وفادار به تمام پاراگراف‌ها، مثال‌ها، پانویس‌ها، لیست‌ها، کدها، معادلات و شکل‌ها.
4. **چپ‌به‌راست بودن کدها و فرمول‌ها:** تمام `code-block`، `eq-math`، و `math-inline` باید `dir="ltr"` داشته باشند تا پرانتزها، منفی‌ها و اندیس‌ها هرگز معکوس نشوند.
5. **پانویس‌ها:** هر `<aside class="footnote">` را بلافاصله بعد از پاراگرافی که `<sup class="fn-ref" data-fn="...">` در آن است قرار دهید تا paginator آن را دقیقاً در پایین همان صفحه و زیر خط نازک پانویس بچیند!
