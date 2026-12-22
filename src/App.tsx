import { useState } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import {
  ArrowLeft, ArrowUpLeft, BarChart3, Boxes, Check, ChevronLeft,
  ClipboardList, CreditCard, LayoutDashboard, Menu, Package,
  ShieldCheck, ShoppingBag, ShoppingCart, Store, Truck, Users, X,
  Zap, Wallet, Warehouse, Globe2, Sparkles, TrendingUp
} from 'lucide-react';

type View = 'home' | 'wholesale' | 'retail' | 'dashboard' | 'about' | 'login' | 'register';

const navItems: { id: View; label: string }[] = [
  { id: 'home', label: 'الرئيسية' }, { id: 'wholesale', label: 'سوق الجملة' },
  { id: 'retail', label: 'متاجر التجزئة' }, { id: 'dashboard', label: 'منظومة الإدارة' },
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
  const [notice, setNotice] = useState('');
  const [workspaceRole, setWorkspaceRole] = useState<'wholesale' | 'retail' | 'customer'>('wholesale');

  const navigate = (next: View) => { setView(next); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const notify = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600); };
  const WorkspaceRoleIcon = workspaceRole === 'wholesale' ? Warehouse : workspaceRole === 'retail' ? Store : ShoppingBag;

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
          <div className="dashboard-preview public-flow-preview">
            <div className="preview-top"><div><span className="preview-dot"></span><span className="preview-dot"></span><span className="preview-dot"></span></div><small>مسارات العمل</small><b>منظومة بضاعتي إكس</b></div>
            <div className="public-flow">
              <div className="public-flow-item"><span><Warehouse size={20}/></span><div><b>تاجر الجملة</b><small>توريد وعروض كميات</small></div></div>
              <div className="public-flow-connector"><span></span><small>طلبات توريد</small></div>
              <div className="public-flow-item"><span><Store size={20}/></span><div><b>تاجر التجزئة</b><small>مشتريات ومخزون ومبيعات</small></div></div>
              <div className="public-flow-connector"><span></span><small>متجر وطلبات</small></div>
              <div className="public-flow-item"><span><ShoppingBag size={20}/></span><div><b>العميل</b><small>استكشاف وشراء من المتاجر</small></div></div>
            </div>
            <div className="public-flow-footer"><ShieldCheck size={16}/> صلاحيات ومسارات واضحة لكل طرف</div>
          </div>
          <div className="floating-card floating-order"><span className="floating-icon"><Package size={17}/></span><div><small>مسار المورد</small><b>توريد منظم</b></div><span className="status-pill">جملة</span></div>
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

      <section className="section-wrap public-overview section-block">
  <div className="section-heading"><div><span className="eyebrow">كيف تعمل المنظومة؟</span><h2>منظومة تدير <em>دورة التجارة.</em></h2></div><p>تبدأ العلاقة من المورد، وتمر بتاجر التجزئة، وتصل إلى العميل ضمن مسارات واضحة ومترابطة.</p></div>
  <div className="info-grid">
    <article className="info-card"><span><Warehouse/></span><h3>توريد بالجملة</h3><p>مساحة للموردين لتنظيم المنتجات وإدارة عروض البيع بالكميات واستقبال طلبات تجار التجزئة.</p></article>
    <article className="info-card"><span><Store/></span><h3>إدارة التجزئة</h3><p>أدوات تساعد المتاجر على تنظيم المشتريات والمخزون والمبيعات وإدارة العلاقة مع العملاء.</p></article>
    <article className="info-card"><span><ShoppingBag/></span><h3>تجربة العملاء</h3><p>مسار واضح لاستكشاف متاجر التجزئة والتعرف على المنتجات وإدارة الطلبات عبر المتجر.</p></article>
  </div>
</section>

      <section className="section-wrap workspace-showcase section-block" id="merchant-workspace">
        <div className="section-heading workspace-showcase-heading">
          <div><span className="eyebrow">MERCHANT WORKSPACE</span><h2>مساحة إدارة <em>تجارتك.</em></h2></div>
          <p>اختر نوع نشاطك لمعاينة تجربة لوحة التحكم المناسبة، والتعرف على الأدوات التي تساعدك في إدارة أعمالك.</p>
        </div>
        <div className="workspace-showcase-toolbar">
          <span className="prototype-label"><span></span> نموذج واجهة أولي</span>
          <div className="workspace-role-switch" role="group" aria-label="اختر نوع الحساب لمعاينة لوحة التحكم">
            <button className={workspaceRole === 'wholesale' ? 'active' : ''} onClick={() => setWorkspaceRole('wholesale')}><Warehouse size={16}/> تاجر جملة</button>
            <button className={workspaceRole === 'retail' ? 'active' : ''} onClick={() => setWorkspaceRole('retail')}><Store size={16}/> تاجر تجزئة</button>
            <button className={workspaceRole === 'customer' ? 'active' : ''} onClick={() => setWorkspaceRole('customer')}><ShoppingBag size={16}/> عميل</button>
          </div>
        </div>
        <div className="workspace-demo-frame">
          <aside className="workspace-demo-sidebar">
            <div className="workspace-demo-brand"><Brand/><span className="workspace-demo-brand-rule"></span></div>
            <span className="workspace-demo-menu-title">القائمة الرئيسية</span>
            <nav aria-label="قائمة نموذج لوحة التحكم">
              <div className="workspace-demo-nav active"><LayoutDashboard size={17}/> نظرة عامة</div>
              <div className="workspace-demo-nav"><Package size={17}/> المنتجات</div>
              <div className="workspace-demo-nav"><ClipboardList size={17}/> طلبات التجار</div>
              <div className="workspace-demo-nav"><CreditCard size={17}/> المبيعات والفواتير</div>
              <div className="workspace-demo-nav"><Warehouse size={17}/> المخزون والمستودعات</div>
              <div className="workspace-demo-nav"><Truck size={17}/> الموردون</div>
              <div className="workspace-demo-nav"><BarChart3 size={17}/> الحسابات والتقارير</div>
            </nav>
            <div className="workspace-demo-sidebar-note"><ShieldCheck size={16}/><span>صلاحيات تناسب نوع حسابك</span></div>
          </aside>
          <div className="workspace-demo-main">
            <div className="workspace-demo-topbar"><span>BIDAATI X / WORKSPACE</span><span className="workspace-demo-date">الثلاثاء، ٢٢ ديسمبر ٢٠٢٦</span></div>
            <div className="workspace-demo-welcome">
              <div><span className="eyebrow">مساحة العمل الخاصة بك</span><h3>مرحباً بك في بضاعتي إكس</h3><p>{workspaceRole === 'wholesale' ? 'نظّم عمليات التوريد، وتابع طلبات التجار، وأدر منتجاتك ومخزونك من مساحة واحدة.' : workspaceRole === 'retail' ? 'تابع مشتريات متجرك ومبيعاتك ومخزونك، وادِر علاقتك بالموردين والعملاء.' : 'استكشف متاجر التجزئة، وتابع طلباتك، واحتفظ بتجربة تسوق منظمة في مكان واحد.'}</p></div>
              <span className="workspace-demo-role">{workspaceRole === 'wholesale' ? 'تاجر جملة' : workspaceRole === 'retail' ? 'تاجر تجزئة' : 'عميل'}</span>
            </div>
            <div className="workspace-demo-content-grid">
              <article className="workspace-demo-panel workspace-demo-focus"><span className="workspace-demo-panel-icon"><WorkspaceRoleIcon size={20}/></span><small>مساحة مخصصة لك</small><h4>{workspaceRole === 'wholesale' ? 'إدارة التوريد والطلبات' : workspaceRole === 'retail' ? 'إدارة المتجر والمبيعات' : 'تجربة تسوق منظمة'}</h4><p>{workspaceRole === 'wholesale' ? 'إدارة المنتجات وعروض الكميات ومتابعة طلبات تجار التجزئة.' : workspaceRole === 'retail' ? 'تنظيم المنتجات والمخزون والفواتير ومتابعة المشتريات.' : 'الوصول إلى متاجر التجزئة واستعراض المنتجات ومتابعة الطلبات.'}</p></article>
              <article className="workspace-demo-panel"><span className="workspace-demo-panel-icon"><ClipboardList size={19}/></span><small>إدارة العمليات</small><h4>كل خطوة واضحة</h4><p>مسارات منظمة للطلبات والفواتير والتعاملات اليومية.</p></article>
              <article className="workspace-demo-panel"><span className="workspace-demo-panel-icon"><Boxes size={19}/></span><small>تنظيم البيانات</small><h4>بيانات مترابطة</h4><p>عرض المعلومات المرتبطة بنوع الحساب والصلاحيات الممنوحة.</p></article>
              <article className="workspace-demo-panel"><span className="workspace-demo-panel-icon"><BarChart3 size={19}/></span><small>رؤية ومتابعة</small><h4>قرارات أوضح</h4><p>أدوات وتقارير تساعد على متابعة النشاط بحسب دورك.</p></article>
            </div>
            <div className="workspace-demo-footnote"><ShieldCheck size={15}/> هذه معاينة تعريفية وليست لوحة تشغيل أو بيانات حساب حقيقية.</div>
          </div>
        </div>
      </section>

      <section className="section-wrap cta-section"><div className="cta-card"><div><span className="eyebrow eyebrow-light">ابدأ من هنا</span><h2>خلّ تجارتك تتحرك<br/>بخطوة أذكى.</h2><p>اختر دورك واكتشف كيف تساعدك بضاعتي إكس في إدارة تجارتك.</p></div><div className="cta-actions"><button className="button button-white" onClick={() => navigate('wholesale')}>أنا تاجر جملة <ArrowLeft size={16}/></button><button className="button button-outline-white" onClick={() => navigate('retail')}>أنا تاجر تجزئة <ArrowLeft size={16}/></button></div><div className="cta-decoration">BX</div></div></section>
    </main>}

    {view === 'wholesale' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> سوق الجملة</div>
  <div className="inner-hero"><div><span className="eyebrow">BIDAATI X / WHOLESALE</span><h1>سوق الجملة،<br/><em>حلقة وصل للتوريد.</em></h1><p>مساحة رقمية لتنظيم العلاقة التجارية بين الموردين وتجار التجزئة، من عرض المنتجات وشروط البيع إلى الطلبات والفواتير.</p></div><div className="inner-hero-art wholesale-art"><div className="box-shape box-a"></div><div className="box-shape box-b"></div><div className="box-shape box-c"></div></div></div>
  <section className="info-intro"><span className="eyebrow">عن القسم</span><h2>ماذا يقدم سوق الجملة؟</h2><p>يجمع القسم أدوات البيع بالجملة في مسار منظم يساعد المورد على إدارة نشاطه، ويمنح تاجر التجزئة طريقة أوضح للوصول إلى الموردين وإدارة مشترياته.</p></section>
  <div className="info-grid">
    <article className="info-card"><span><Package/></span><h3>إدارة المنتجات والعروض</h3><p>تنظيم بيانات المنتجات والتصنيفات والوحدات وتحديد شروط البيع والكميات المتاحة.</p></article>
    <article className="info-card"><span><TrendingUp/></span><h3>شرائح أسعار الكميات</h3><p>دعم تسعير الجملة بحسب كمية الشراء لتوضيح السعر المناسب لكل شريحة.</p></article>
    <article className="info-card"><span><ClipboardList/></span><h3>طلبات وفواتير منظمة</h3><p>متابعة دورة الطلب والفاتورة والتسويات مع وضوح حالة كل عملية تجارية.</p></article>
    <article className="info-card"><span><Warehouse/></span><h3>المخزون والتوريد</h3><p>تصور موحد لإدارة المخزون والمستودعات وحركات التوريد المرتبطة بالمبيعات.</p></article>
    <article className="info-card"><span><Users/></span><h3>علاقات الموردين والتجار</h3><p>تنظيم التعاملات بين الموردين وتجار التجزئة ضمن حسابات وصلاحيات محددة.</p></article>
    <article className="info-card"><span><BarChart3/></span><h3>متابعة الأداء</h3><p>تقارير لمتابعة المبيعات والطلبات والأرصدة واتخاذ قرارات أفضل.</p></article>
  </div>
  <div className="info-process"><h2>كيف يستفيد التاجر؟</h2><ol><li><b>استكشاف الموردين:</b> الوصول إلى عروض التوريد المناسبة للنشاط.</li><li><b>مراجعة شروط الشراء:</b> فهم أسعار الكميات والوحدات وشروط الطلب.</li><li><b>إدارة العملية:</b> متابعة الطلب والفاتورة والتسوية ضمن مسار واحد.</li></ol></div>
  <div className="info-cta"><div><h2>هل أنت تاجر جملة أو تجزئة؟</h2><p>أنشئ حسابك واختر نوع نشاطك للوصول إلى المسار المناسب بعد تفعيل الحساب.</p></div><button className="button button-primary" onClick={() => navigate('register')}>إنشاء حساب <ArrowLeft size={16}/></button></div>
</main>}

    {view === 'retail' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> متاجر التجزئة</div>
  <div className="inner-hero retail-inner"><div><span className="eyebrow">BIDAATI X / RETAIL</span><h1>متاجر التجزئة،<br/><em>إدارة متكاملة للبيع.</em></h1><p>منظومة تساعد تاجر التجزئة على إدارة متجره ومشترياته ومخزونه ومبيعاته، وتوفر للعملاء مساراً منظماً للتسوق من المتاجر.</p></div><div className="retail-hero-art"><div className="retail-hero-circle"><Store/></div><span>نظّم • أدر • نمّ</span></div></div>
  <section className="info-intro"><span className="eyebrow">عن القسم</span><h2>من المشتريات إلى البيع للعميل</h2><p>يربط قسم التجزئة بين احتياجات التاجر التشغيلية وتجربة العميل، مع أدوات تغطي دورة المتجر اليومية وتساعد على وضوح العمليات.</p></section>
  <div className="info-grid">
    <article className="info-card"><span><ShoppingCart/></span><h3>الشراء من سوق الجملة</h3><p>الوصول إلى الموردين وإدارة المشتريات وفق احتياجات المتجر وشروط التوريد.</p></article>
    <article className="info-card"><span><Store/></span><h3>إدارة المتجر</h3><p>تنظيم بيانات المتجر وكتالوج المنتجات والتصنيفات وتجربة عرضها للعملاء.</p></article>
    <article className="info-card"><span><Boxes/></span><h3>المخزون والمستودعات</h3><p>متابعة الكميات وحركات المخزون وربطها بالمشتريات والمبيعات.</p></article>
    <article className="info-card"><span><CreditCard/></span><h3>المبيعات ونقاط البيع</h3><p>إدارة عمليات البيع والفواتير والتحصيلات ضمن مسار واضح.</p></article>
    <article className="info-card"><span><Wallet/></span><h3>الحسابات والتقارير</h3><p>متابعة أرصدة العملاء والموردين ومؤشرات النشاط المالي والتشغيلي.</p></article>
    <article className="info-card"><span><Users/></span><h3>خدمة العملاء</h3><p>تنظيم طلبات العملاء ومتابعة حالتها وإدارة العلاقة معهم.</p></article>
  </div>
  <div className="info-process"><h2>رحلة تاجر التجزئة</h2><ol><li><b>التوريد:</b> تحديد الاحتياجات والشراء من الموردين.</li><li><b>التجهيز:</b> تنظيم المنتجات والمخزون داخل المتجر.</li><li><b>البيع:</b> استقبال طلبات العملاء وإدارة الفواتير والتحصيل.</li><li><b>المراجعة:</b> متابعة التقارير والأرصدة لاتخاذ قرارات تشغيلية.</li></ol></div>
  <div className="info-cta"><div><h2>ابدأ بإدارة متجرك ضمن المنظومة</h2><p>اختر حساب تاجر التجزئة عند إنشاء الحساب، ثم أكمل متطلبات التفعيل.</p></div><button className="button button-primary" onClick={() => navigate('register')}>إنشاء حساب تاجر <ArrowLeft size={16}/></button></div>
</main>}

    {view === 'dashboard' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> منظومة الإدارة</div>
  <div className="inner-hero"><div><span className="eyebrow">BIDAATI X / BUSINESS MANAGEMENT</span><h1>إدارة تجارتك،<br/><em>من مكان واحد.</em></h1><p>تعرف على الأدوات التي تجمع العمليات اليومية للتاجر في منظومة واحدة، دون عرض بيانات تشغيلية قبل تسجيل الدخول.</p></div><div className="inner-hero-art"><div className="retail-hero-circle"><LayoutDashboard/></div></div></div>
  <section className="info-intro"><span className="eyebrow">قدرات المنظومة</span><h2>أدوات مترابطة لإدارة النشاط</h2><p>تختلف الأدوات المتاحة بحسب نوع الحساب والصلاحيات، وتتكامل لتقليل تشتت البيانات بين الأقسام.</p></section>
  <div className="info-grid">
    <article className="info-card"><span><Wallet/></span><h3>النظام المحاسبي</h3><p>متابعة القيود والفواتير والسندات والأرصدة والتقارير المالية.</p></article>
    <article className="info-card"><span><Boxes/></span><h3>إدارة المخزون</h3><p>تنظيم الأصناف والكميات والمستودعات وحركات الإدخال والإخراج.</p></article>
    <article className="info-card"><span><Warehouse/></span><h3>الفروع والمستودعات</h3><p>إدارة مواقع النشاط ومتابعة المخزون والعمليات بحسب الفرع.</p></article>
    <article className="info-card"><span><ClipboardList/></span><h3>الطلبات والفواتير</h3><p>ربط الطلبات بالفواتير وحالات السداد والتسويات.</p></article>
    <article className="info-card"><span><ShieldCheck/></span><h3>الصلاحيات وسجل العمليات</h3><p>تحديد صلاحيات المستخدمين وتوثيق الإجراءات المهمة داخل النشاط.</p></article>
    <article className="info-card"><span><BarChart3/></span><h3>التقارير ومؤشرات الأداء</h3><p>قراءة أداء المبيعات والمشتريات والمخزون والنتائج المالية.</p></article>
  </div>
  <div className="info-cta"><div><h2>مساحة العمل تبدأ بعد تسجيل الدخول</h2><p>أنشئ حساباً مناسباً لنشاطك، وسيتم عرض الأدوات والصلاحيات المرتبطة بنوع حسابك.</p></div><button className="button button-primary" onClick={() => navigate('login')}>تسجيل الدخول <ArrowLeft size={16}/></button></div>
</main>}

    {view === 'about' && <main className="inner-page section-wrap"><div className="breadcrumb">الرئيسية <ChevronLeft/> عن المنصة</div><div className="about-hero"><span className="eyebrow">ABOUT BIDAATI X</span><h1>نربط أطراف التجارة،<br/><em>ونبسط تفاصيلها.</em></h1><p>بضاعتي إكس تصور لمنظومة رقمية تجعل العلاقة بين المورد والتاجر والعميل أكثر وضوحاً وترابطاً، وتمنح كل نشاط أدوات تناسب طريقة عمله.</p></div><div className="about-values"><div><Globe2/><b>منظومة مترابطة</b><p>مسارات واضحة لكل طرف في دورة التجارة.</p></div><div><ShieldCheck/><b>ثقة ووضوح</b><p>صلاحيات وعمليات منظمة وقابلة للتتبع.</p></div><div><Zap/><b>تقنية عملية</b><p>أدوات تساعد على اتخاذ قرارات أفضل.</p></div></div></main>}

    <footer className="site-footer"><div className="section-wrap footer-main"><div className="footer-brand"><Brand light/><p>منظومة واحدة تربط الجملة والتجزئة والعملاء، وتمنح تجارتك مساحة للنمو.</p></div><div><b>استكشف</b><button onClick={()=>navigate('wholesale')}>سوق الجملة</button><button onClick={()=>navigate('retail')}>متاجر التجزئة</button><button onClick={()=>navigate('dashboard')}>منظومة الإدارة</button></div><div><b>عن بضاعتي إكس</b><button onClick={()=>navigate('about')}>عن المنصة</button><button onClick={()=>notify('سيتم توفير مركز المساعدة لاحقاً.')}>مركز المساعدة</button><button onClick={()=>notify('سيتم نشر السياسات قبل الإطلاق.')}>الخصوصية والاستخدام</button></div><div className="footer-contact"><b>ابدأ رحلتك التجارية</b><p>اختر المسار الذي يناسب نشاطك.</p><button className="button button-primary" onClick={()=>navigate('dashboard')}>تعرّف على المنظومة <ArrowLeft size={15}/></button></div></div><div className="section-wrap footer-bottom"><span>© 2026 BIDAATI X. جميع الحقوق محفوظة.</span><span>صُممت لتجارتك، من البداية إلى التوسع.</span></div></footer>
    {notice && <div className="toast"><Check size={17}/>{notice}</div>}
  </div>;
}

export default App;