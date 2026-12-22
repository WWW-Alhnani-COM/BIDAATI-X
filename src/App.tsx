import { useState } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import {
  ArrowLeft, ArrowUpLeft, BarChart3, Boxes, Check, ChevronDown, ChevronLeft,
  CircleHelp, ClipboardList, CreditCard, LayoutDashboard, Menu, Package,
  Search, ShieldCheck, ShoppingBag, ShoppingCart, Store, Truck, Users, X,
  Zap, Wallet, Warehouse, Globe2, Sparkles, TrendingUp, Clock3
} from 'lucide-react';

type View = 'home' | 'wholesale' | 'retail' | 'dashboard' | 'about' | 'login' | 'register';

const products = [
  { name: 'قهوة عربية فاخرة', category: 'مواد غذائية', price: '18,500', unit: 'للكرتون', tag: 'الأكثر طلباً', color: 'sand', initials: 'ق' },
  { name: 'منظفات متعددة الاستخدام', category: 'منظفات', price: '12,000', unit: 'للكرتون', tag: 'سعر جملة', color: 'mint', initials: 'م' },
  { name: 'مستلزمات منزلية', category: 'أدوات منزلية', price: '7,800', unit: 'للوحدة', tag: 'عرض مورد', color: 'lavender', initials: 'ب' },
];

const navItems: { id: View; label: string }[] = [
  { id: 'home', label: 'الرئيسية' }, { id: 'wholesale', label: 'سوق الجملة' },
  { id: 'retail', label: 'متاجر التجزئة' }, { id: 'dashboard', label: 'لوحة التاجر' },
  { id: 'about', label: 'عن المنصة' },
];

function Brand({ light = false }: { light?: boolean }) {
  return <div className={`brand ${light ? 'brand-light' : ''}`}>
    <span className="brand-mark"><span></span><i></i></span>
    <span className="brand-word"><b>BIDAATI<span> X</span></b><small>بضاعتي إكس</small></span>
  </div>;
}

function App() {
  const [view, setView] = useState<View>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeRole, setActiveRole] = useState<'wholesale' | 'retail' | 'customer'>('retail');
  const [notice, setNotice] = useState('');

  const navigate = (next: View) => { setView(next); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const notify = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600); };

  return <div className="app-shell">
    <div className="announcement"><Sparkles size={14} /> منظومة تجارية واحدة — من المورد إلى المتجر إلى العميل <span>اكتشف بضاعتي إكس</span></div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu" aria-label="فتح القائمة" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        <button className="brand-button" onClick={() => navigate('home')} aria-label="العودة للرئيسية"><Brand /></button>
        <nav className={`main-nav ${mobileOpen ? 'nav-open' : ''}`}>
          {navItems.map(item => <button key={item.id} className={view === item.id ? 'nav-link active' : 'nav-link'} onClick={() => navigate(item.id)}>{item.label}</button>)}
        </nav>
        <div className="header-actions">
          <button className="search-trigger" onClick={() => document.getElementById('market-search')?.focus()}><Search size={17} /><span>ابحث عن منتج أو متجر</span><kbd>⌘ K</kbd></button>
          <button className="login-link" onClick={() => navigate('login')}>تسجيل الدخول</button>
          <button className="button button-primary button-small" onClick={() => navigate('register')}>إنشاء حساب <ArrowLeft size={15}/></button>
        </div>
      </div>
    </header>

    {view === 'login' && <LoginPage onBack={() => navigate('home')} onRegister={() => navigate('register')} onSubmit={() => notify('واجهة تسجيل الدخول جاهزة، وسيتم تفعيل الدخول بعد ربط خدمة المصادقة.')} />}

    {view === 'register' && <RegisterPage onBack={() => navigate('home')} onLogin={() => navigate('login')} onSubmit={(role) => notify(role === 'customer' ? 'تم تجهيز نموذج العميل. سيتم تفعيل إنشاء الحساب بعد ربط خدمة المصادقة.' : 'تم تجهيز طلب التاجر. سيخضع الحساب لمراجعة الإدارة بعد ربط خدمة التسجيل.')} />}

    {view === 'home' && <main>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"></span> منظومة التجارة الذكية</div>
          <h1>كل تجارتك،<br/><em>في مكان واحد.</em></h1>
          <p className="hero-description">منصة تجمع تجار الجملة والتجزئة والعملاء في تجربة واحدة مترابطة. اشترِ، بِع، وأدر أعمالك بثقة ووضوح.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => navigate('wholesale')}>استكشف سوق الجملة <ArrowLeft size={17}/></button>
            <button className="button button-secondary" onClick={() => navigate('retail')}>تصفح المتاجر <Store size={17}/></button>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>ج</span><span>ت</span><span>م</span><b>+</b></div><div><strong>منظومة لكل أطراف التجارة</strong><small>جملة · تجزئة · عملاء</small></div><div className="proof-divider"></div><div className="proof-rating"><ShieldCheck size={18}/><span>تجربة منظمة وموثوقة</span></div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
          <div className="dashboard-preview">
            <div className="preview-top"><div><span className="preview-dot"></span><span className="preview-dot"></span><span className="preview-dot"></span></div><small>نظرة عامة على تجارتك</small><b>لوحة التحكم</b></div>
            <div className="preview-welcome"><div><small>مرحباً بعودتك</small><strong>إليك ملخص نشاطك اليوم</strong></div><span className="preview-date">اليوم، ٢٢ ديسمبر</span></div>
            <div className="preview-stats"><div><span><Wallet size={16}/></span><small>إجمالي المبيعات</small><b>٢٤,٨٥٠ <i>ر.س</i></b><em><TrendingUp size={12}/> ١٢.٥٪</em></div><div><span className="stat-icon-orange"><ShoppingBag size={16}/></span><small>الطلبات الجديدة</small><b>١٢٨</b><em><TrendingUp size={12}/> ٨.٢٪</em></div></div>
            <div className="preview-chart"><div className="chart-heading"><b>حركة المبيعات</b><small>آخر ٧ أيام <ChevronDown size={12}/></small></div><div className="chart-bars">{[38,55,43,72,58,88,66,96,74,83,61,92].map((h,i)=><span key={i} style={{height: h+'%'}} className={i===7?'bar-highlight':''}></span>)}</div><div className="chart-labels"><small>السبت</small><small>الإثنين</small><small>الأربعاء</small><small>الجمعة</small></div></div>
          </div>
          <div className="floating-card floating-order"><span className="floating-icon"><Package size={17}/></span><div><small>طلب شراء جديد</small><b>#BX-2084</b></div><span className="status-pill">جديد</span></div>
          <div className="floating-card floating-sync"><span className="sync-check"><Check size={15}/></span><div><b>كل عملياتك مترابطة</b><small>المخزون والحسابات والطلبات</small></div></div>
          <div className="hero-stamp"><span>تجارة</span><b>بلا<br/>تعقيد.</b><ArrowUpLeft size={17}/></div>
        </div>
      </section>

      <section className="trust-strip"><div className="section-wrap trust-inner"><span>منظومة واحدة لأعمالك</span><div><Boxes/> إدارة المخزون</div><div><BarChart3/> رؤية مالية أوضح</div><div><Truck/> حركة توريد مترابطة</div><div><ShieldCheck/> صلاحيات منظمة</div></div></section>

      <section className="section-wrap pathways section-block">
        <div className="section-heading"><div><span className="eyebrow">مصمم لكل دور</span><h2>تجارتك تبدأ من <em>مكانك.</em></h2></div><p>سواء كنت مورداً أو صاحب متجر أو تتسوق لاحتياجاتك، ستجد الأدوات المناسبة لك.</p></div>
        <div className="path-grid">
          <article className="path-card wholesale-card"><div className="path-card-top"><span className="path-icon"><Warehouse/></span><span className="path-number">01 / B2B</span></div><div className="path-art wholesale-art"><div className="box-shape box-a"></div><div className="box-shape box-b"></div><div className="box-shape box-c"></div><span className="art-line"></span></div><h3>تاجر جملة</h3><p>وسّع شبكة توزيعك، اعرض منتجاتك، وأدر طلبات التجار ومخزونك من مكان واحد.</p><ul><li><Check/> إدارة الموردين والمنتجات</li><li><Check/> أسعار وشرائح كميات</li><li><Check/> طلبات وفواتير مترابطة</li></ul><button className="text-link" onClick={() => navigate('wholesale')}>اكتشف مزايا الجملة <ArrowLeft size={16}/></button></article>
          <article className="path-card retail-card"><div className="path-card-top"><span className="path-icon"><Store/></span><span className="path-number">02 / RETAIL</span></div><div className="path-art retail-art"><div className="shop-front"><span></span><i></i><b></b></div><div className="shop-bag"><ShoppingBag/></div></div><h3>تاجر تجزئة</h3><p>اشترِ من موردين متعددين، نظّم مخزونك، وأدر متجرك ومبيعاتك بسهولة.</p><ul><li><Check/> سوق موردين ومقارنة أسعار</li><li><Check/> إدارة المتجر والمخزون</li><li><Check/> مبيعات وحسابات وتقارير</li></ul><button className="text-link" onClick={() => navigate('retail')}>اكتشف مزايا التجزئة <ArrowLeft size={16}/></button></article>
          <article className="path-card customer-card"><div className="path-card-top"><span className="path-icon"><ShoppingCart/></span><span className="path-number">03 / CUSTOMER</span></div><div className="path-art customer-art"><div className="customer-circle"><ShoppingBag/></div><span className="spark spark-a">✳</span><span className="spark spark-b">✳</span></div><h3>عميل</h3><p>اكتشف متاجر التجزئة، قارن المنتجات، واطلب احتياجاتك بتجربة سلسة.</p><ul><li><Check/> متاجر ومنتجات متنوعة</li><li><Check/> بحث وتصنيفات سهلة</li><li><Check/> متابعة طلباتك</li></ul><button className="text-link" onClick={() => navigate('retail')}>تصفح المتاجر <ArrowLeft size={16}/></button></article>
        </div>
      </section>

      <section className="feature-band"><div className="section-wrap feature-layout"><div><span className="eyebrow eyebrow-light">أكثر من مجرد متجر</span><h2>منظومة واحدة.<br/><em>صورة أوضح لأعمالك.</em></h2><p>اربط عمليات الشراء والبيع والمخزون والحسابات في تجربة مصممة لتناسب واقع التجارة.</p><button className="button button-white" onClick={() => navigate('about')}>تعرف على المنصة <ArrowLeft size={16}/></button></div><div className="feature-grid"><div><span><ClipboardList/></span><b>عمليات مترابطة</b><small>من الطلب حتى الفاتورة والتسليم.</small></div><div><span><Wallet/></span><b>إدارة مالية</b><small>متابعة الأرصدة والتحصيلات.</small></div><div><span><Warehouse/></span><b>مخزون منظم</b><small>فروع ومستودعات وحركات واضحة.</small></div><div><span><Users/></span><b>صلاحيات مرنة</b><small>كل عضو يرى ما يحتاجه فقط.</small></div></div></div></section>

      <section className="section-wrap market-section section-block"><div className="section-heading"><div><span className="eyebrow">من سوق الجملة</span><h2>اكتشف منتجات <em>الموردين.</em></h2></div><button className="text-link" onClick={() => navigate('wholesale')}>عرض السوق <ArrowLeft size={16}/></button></div><div className="product-grid">{products.map((p,i)=><article className="product-card" key={p.name}><div className={`product-visual ${p.color}`}><span className="product-tag">{p.tag}</span><div className="product-symbol">{p.initials}</div><span className="product-orbit"></span></div><div className="product-info"><small>{p.category}</small><h3>{p.name}</h3><div className="product-bottom"><strong>{p.price} <small>ر.ي</small></strong><span>{p.unit}</span></div><button onClick={() => notify('هذه بطاقة عرض تجريبي، وسيتم ربط الطلبات بالخدمات الخلفية لاحقاً.')}>عرض المنتج <ArrowLeft size={14}/></button></div></article>)}</div><p className="demo-note"><CircleHelp size={14}/> المنتجات والأسعار المعروضة أمثلة توضيحية وليست عروضاً تجارية فعلية.</p></section>

      <section className="section-wrap cta-section"><div className="cta-card"><div><span className="eyebrow eyebrow-light">ابدأ من هنا</span><h2>خلّ تجارتك تتحرك<br/>بخطوة أذكى.</h2><p>اختر دورك واكتشف كيف تساعدك بضاعتي إكس في إدارة تجارتك.</p></div><div className="cta-actions"><button className="button button-white" onClick={() => navigate('wholesale')}>أنا تاجر جملة <ArrowLeft size={16}/></button><button className="button button-outline-white" onClick={() => navigate('retail')}>أنا تاجر تجزئة <ArrowLeft size={16}/></button></div><div className="cta-decoration">BX</div></div></section>
    </main>}

    {view === 'wholesale' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> سوق الجملة</div><div className="inner-hero"><div><span className="eyebrow">BIDAATI X / WHOLESALE</span><h1>سوق الجملة،<br/><em>فرصتك للتوسع.</em></h1><p>اكتشف منتجات الموردين وأسعار الكميات، وابنِ علاقات توريد أكثر تنظيماً.</p></div><div className="inner-hero-art wholesale-art"><div className="box-shape box-a"></div><div className="box-shape box-b"></div><div className="box-shape box-c"></div></div></div><div className="market-toolbar"><label className="market-search"><Search/><input id="market-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن منتج أو مورد..."/></label><button className="filter-button"><ChevronDown/> جميع التصنيفات</button><button className="filter-button"><ChevronDown/> ترتيب حسب</button></div><div className="market-results"><div><b>منتجات الموردين</b><small>عروض توضيحية للتصميم</small></div><div className="product-grid">{products.filter(p=>p.name.includes(query)||p.category.includes(query)).map(p=><article className="product-card" key={p.name}><div className={`product-visual ${p.color}`}><span className="product-tag">{p.tag}</span><div className="product-symbol">{p.initials}</div><span className="product-orbit"></span></div><div className="product-info"><small>{p.category}</small><h3>{p.name}</h3><div className="product-bottom"><strong>{p.price} <small>ر.ي</small></strong><span>{p.unit}</span></div><button onClick={()=>notify('تفاصيل المنتج ستتوفر عند ربط بيانات الموردين.')}>تفاصيل المنتج <ArrowLeft size={14}/></button></div></article>)}</div></div></main>}

    {view === 'retail' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> متاجر التجزئة</div><div className="inner-hero retail-inner"><div><span className="eyebrow">BIDAATI X / RETAIL</span><h1>متاجر قريبة،<br/><em>وتجربة أسهل.</em></h1><p>تصفح متاجر التجزئة واكتشف المنتجات التي يقدمها التجار في مكان واحد.</p></div><div className="retail-hero-art"><div className="retail-hero-circle"><Store/></div><span>اكتشف • اختر • اطلب</span></div></div><div className="market-toolbar"><label className="market-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن متجر أو منتج..."/></label><button className="filter-button"><ChevronDown/> جميع التصنيفات</button></div><div className="store-grid">{['متجر البيت العصري','أسواق الوفرة','ركن العناية','متجر الاختيار'].filter(x=>x.includes(query)).map((name,i)=><article className="store-card" key={name}><div className={`store-cover cover-${i+1}`}><span>{['ب','و','ع','خ'][i]}</span></div><div className="store-card-info"><div><b>{name}</b><small>متجر تجزئة · متجر تجريبي</small></div><span className="verified"><ShieldCheck size={15}/> معتمد تجريبياً</span><button onClick={()=>notify('سيتم فتح المتجر بعد ربط كتالوجات التجار.')}>زيارة المتجر <ArrowLeft size={15}/></button></div></article>)}</div></main>}

    {view === 'dashboard' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> مساحة التاجر</div><div className="dashboard-head"><div><span className="eyebrow">MERCHANT WORKSPACE</span><h1>مساحة إدارة <em>تجارتك.</em></h1><p>اختر نوع نشاطك لمعاينة تجربة لوحة التحكم المناسبة.</p></div><span className="prototype-label"><span></span> نموذج واجهة أولي</span></div><div className="role-switch"><button className={activeRole==='wholesale'?'selected':''} onClick={()=>setActiveRole('wholesale')}><Warehouse/> تاجر جملة</button><button className={activeRole==='retail'?'selected':''} onClick={()=>setActiveRole('retail')}><Store/> تاجر تجزئة</button><button className={activeRole==='customer'?'selected':''} onClick={()=>setActiveRole('customer')}><ShoppingBag/> عميل</button></div><div className="workspace"><aside className="workspace-sidebar"><Brand/><small>القائمة الرئيسية</small>{(activeRole==='wholesale'?['نظرة عامة','المنتجات','طلبات التجار','المبيعات والفواتير','المخزون والمستودعات','الموردون','الحسابات والتقارير']:activeRole==='retail'?['نظرة عامة','سوق الموردين','المشتريات','منتجات المتجر','طلبات العملاء','المخزون','المبيعات ونقاط البيع','الحسابات والتقارير']:['نظرة عامة','استكشاف المتاجر','طلباتي','المفضلة','حسابي']).map((x,i)=><div className={i===0?'workspace-menu-item current':'workspace-menu-item'} key={x}>{[<LayoutDashboard/>,<Package/>,<ClipboardList/>,<ShoppingBag/>,<Warehouse/>,<Users/>,<BarChart3/>][i%7]} {x}</div>)}</aside><div className="workspace-main"><div className="workspace-top"><div><small>الثلاثاء، ٢٢ ديسمبر ٢٠٢٦</small><b>مرحباً بك في بضاعتي إكس</b></div><span className="workspace-avatar">م</span></div><div className="workspace-title"><div><h3>{activeRole==='wholesale'?'ملخص نشاط الجملة':activeRole==='retail'?'ملخص نشاط المتجر':'ملخص حسابك'}</h3><small>نظرة عامة على نشاطك</small></div><span className="prototype-label">بيانات تجريبية</span></div><div className="workspace-stats">{(activeRole==='customer'?[['طلباتي','٤','clipboard'],['المفضلة','٨','heart'],['المتاجر','١٢','store']]:[['إجمالي المبيعات','٢٤,٨٥٠','wallet'],['الطلبات','١٢٨','orders'],['المنتجات','٣٤٥','package'],['المخزون','٨٦٪','stock']]).map((x,i)=><div className="workspace-stat" key={x[0]}><span>{i===0?<Wallet/>:i===1?<ClipboardList/>:i===2?<Package/>:<Boxes/>}</span><small>{x[0]}</small><b>{x[1]}</b><em>بيانات للعرض فقط</em></div>)}</div><div className="workspace-lower"><div className="workspace-panel"><b>آخر العمليات</b>{['طلب جديد قيد المراجعة','تحديث بيانات منتج','تم تسجيل فاتورة تجريبية'].map((x,i)=><div className="activity-row" key={x}><span className="activity-dot"></span><div><b>{x}</b><small>منذ {i+1} ساعة</small></div><ChevronLeft/></div>)}</div><div className="workspace-panel quick-panel"><b>اختصارات سريعة</b><button onClick={()=>notify('هذه وظيفة توضيحية للواجهة.') }><Package/> إضافة منتج</button><button onClick={()=>notify('هذه وظيفة توضيحية للواجهة.') }><ClipboardList/> عرض الطلبات</button><button onClick={()=>notify('هذه وظيفة توضيحية للواجهة.') }><BarChart3/> التقارير</button></div></div></div></div></main>}

    {view === 'about' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> عن المنصة</div><div className="about-hero"><span className="eyebrow">ABOUT BIDAATI X</span><h1>نربط أطراف التجارة،<br/><em>ونبسط تفاصيلها.</em></h1><p>بضاعتي إكس تصور لمنظومة رقمية تجعل العلاقة بين المورد والتاجر والعميل أكثر وضوحاً وترابطاً، وتمنح كل نشاط أدوات تناسب طريقة عمله.</p></div><div className="about-values"><div><Globe2/><b>منظومة مترابطة</b><p>مسارات واضحة لكل طرف في دورة التجارة.</p></div><div><ShieldCheck/><b>ثقة ووضوح</b><p>صلاحيات وعمليات منظمة وقابلة للتتبع.</p></div><div><Zap/><b>تقنية عملية</b><p>أدوات تساعد على اتخاذ قرارات أفضل.</p></div></div></main>}

    <footer className="site-footer"><div className="section-wrap footer-main"><div className="footer-brand"><Brand light/><p>منظومة واحدة تربط الجملة والتجزئة والعملاء، وتمنح تجارتك مساحة للنمو.</p></div><div><b>استكشف</b><button onClick={()=>navigate('wholesale')}>سوق الجملة</button><button onClick={()=>navigate('retail')}>متاجر التجزئة</button><button onClick={()=>navigate('dashboard')}>مساحة التاجر</button></div><div><b>عن بضاعتي إكس</b><button onClick={()=>navigate('about')}>عن المنصة</button><button onClick={()=>notify('سيتم توفير مركز المساعدة لاحقاً.')}>مركز المساعدة</button><button onClick={()=>notify('سيتم نشر السياسات قبل الإطلاق.')}>الخصوصية والاستخدام</button></div><div className="footer-contact"><b>ابدأ رحلتك التجارية</b><p>اختر المسار الذي يناسب نشاطك.</p><button className="button button-primary" onClick={()=>navigate('dashboard')}>استكشف المنصة <ArrowLeft size={15}/></button></div></div><div className="section-wrap footer-bottom"><span>© 2026 BIDAATI X. جميع الحقوق محفوظة.</span><span>صُممت لتجارتك، من البداية إلى التوسع.</span></div></footer>
    {notice && <div className="toast"><Check size={17}/>{notice}</div>}
  </div>;
}

export default App;