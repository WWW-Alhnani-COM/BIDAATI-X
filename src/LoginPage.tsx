import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react';

type LoginPageProps = {
  onBack: () => void;
  onSubmit: () => void;
};

export default function LoginPage({ onBack, onSubmit }: LoginPageProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!identifier.trim() || !password) {
      setError('أدخل رقم الجوال أو البريد الإلكتروني وكلمة المرور.');
      return;
    }
    setError('');
    onSubmit();
  };

  return (
    <main className="auth-page">
      <section className="auth-shell" aria-labelledby="auth-title">
        <div className="auth-aside">
          <button className="auth-back auth-back-light" onClick={onBack} type="button">
            <ArrowRight size={17} /> العودة إلى الرئيسية
          </button>
          <div className="auth-aside-content">
            <span className="auth-kicker"><span /> BIDAATI X / YOUR BUSINESS SPACE</span>
            <h1>تجارتك تبدأ<br /><em>من هنا.</em></h1>
            <p>ادخل إلى مساحتك لإدارة عملياتك ومتابعة تجارتك ضمن منظومة واحدة.</p>
            <div className="auth-benefits">
              <div><span><ShieldCheck size={18} /></span><div><b>مساحة آمنة ومنظمة</b><small>تجربة مصممة لكل نوع من الحسابات</small></div></div>
              <div><span><LockKeyhole size={18} /></span><div><b>كل أعمالك في مكان واحد</b><small>الوصول إلى أدواتك وعملياتك بسهولة</small></div></div>
            </div>
          </div>
          <div className="auth-aside-footer"><b>BIDAATI <i>X</i></b><span>منظومة واحدة. تجارة مترابطة.</span></div>
          <div className="auth-watermark">BX</div>
        </div>

        <div className="auth-form-side">
          <button className="auth-back auth-back-mobile" onClick={onBack} type="button">
            <ArrowRight size={17} /> الرئيسية
          </button>
          <div className="auth-brand">
            <span className="auth-brand-mark">B<span>X</span></span>
            <span><b>BIDAATI <i>X</i></b><small>بضاعتي إكس</small></span>
          </div>
          <div className="auth-form-heading">
            <span className="auth-kicker">مرحباً بعودتك</span>
            <h2 id="auth-title">تسجيل الدخول</h2>
            <p>أدخل بيانات حسابك للمتابعة إلى منصتك.</p>
          </div>

          <form className="auth-form" onSubmit={submit} noValidate>
            <label htmlFor="auth-identifier">رقم الجوال أو البريد الإلكتروني</label>
            <input
              id="auth-identifier"
              type="text"
              autoComplete="username"
              placeholder="مثال: 7XXXXXXXX أو name@example.com"
              value={identifier}
              onChange={event => setIdentifier(event.target.value)}
            />

            <div className="auth-password-label">
              <label htmlFor="auth-password">كلمة المرور</label>
              <button type="button" onClick={() => setError('استعادة كلمة المرور ستتوفر بعد ربط خدمة المصادقة.')}>نسيت كلمة المرور؟</button>
            </div>
            <div className="auth-password-field">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={event => setPassword(event.target.value)}
              />
              <button type="button" aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'} onClick={() => setShowPassword(value => !value)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <label className="auth-remember">
              <input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} />
              <span>تذكرني على هذا الجهاز</span>
            </label>

            {error && <p className="auth-error" role="alert">{error}</p>}
            <button className="auth-submit" type="submit">تسجيل الدخول <ArrowLeft size={17} /></button>
          </form>

          <div className="auth-divider"><span>الدخول إلى حسابك</span></div>
          <p className="auth-register">ليس لديك حساب؟ <button type="button" onClick={() => setError('سيتم فتح تسجيل التاجر بعد تجهيز نموذج التسجيل.')}>إنشاء حساب تاجر</button></p>
          <p className="auth-legal">بمتابعة الدخول، فإنك تقر بالالتزام بسياسات المنصة وشروط الاستخدام.</p>
        </div>
      </section>
    </main>
  );
}
