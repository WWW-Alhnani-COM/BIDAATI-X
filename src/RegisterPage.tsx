import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Eye, EyeOff, ShoppingBag, Store, Warehouse } from 'lucide-react';

type AccountRole = 'wholesale' | 'retail' | 'customer';
type RegisterPageProps = {
  onBack: () => void;
  onLogin: () => void;
  onSubmit: (role: AccountRole) => void;
};

const roleOptions = [
  { id: 'wholesale' as const, title: 'تاجر جملة', description: 'أعرض منتجاتك وابدأ التوريد لتجار التجزئة.', Icon: Warehouse, note: 'يتطلب مراجعة واعتماد الإدارة' },
  { id: 'retail' as const, title: 'تاجر تجزئة', description: 'أنشئ متجرك واشترِ من الموردين وأدر مبيعاتك.', Icon: Store, note: 'يتطلب مراجعة واعتماد الإدارة' },
  { id: 'customer' as const, title: 'عميل', description: 'تصفح متاجر التجزئة واطلب المنتجات بسهولة.', Icon: ShoppingBag, note: 'إنشاء الحساب مباشرة' },
];

export default function RegisterPage({ onBack, onLogin, onSubmit }: RegisterPageProps) {
  const [role, setRole] = useState<AccountRole>('customer');
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ fullName: '', businessName: '', activity: '', phone: '', email: '', city: '', password: '' });
  const [error, setError] = useState('');

  const update = (field: keyof typeof form, value: string) => setForm(current => ({ ...current, [field]: value }));
  const selectedRole = roleOptions.find(option => option.id === role)!;
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.password.trim()) {
      setError('يرجى إدخال الاسم ورقم الجوال وكلمة المرور.');
      return;
    }
    if (role !== 'customer' && (!form.businessName.trim() || !form.activity.trim())) {
      setError('يرجى إدخال اسم النشاط ونوعه.');
      return;
    }
    if (form.password.length < 8) {
      setError('يجب ألا تقل كلمة المرور عن 8 أحرف أو أرقام.');
      return;
    }
    setError('');
    onSubmit(role);
  };

  return <main className="register-page">
    <section className="register-shell" aria-labelledby="register-title">
      <header className="register-header">
        <button type="button" className="register-back" onClick={onBack}><ArrowRight size={17}/> العودة للرئيسية</button>
        <div className="register-brand" dir="ltr"><span>BX</span><div><b>BIDAATI <i>X</i></b><small>بضاعتي إكس</small></div></div>
        <span className="register-kicker">BIDAATI X / CREATE ACCOUNT</span>
        <h1 id="register-title">ابدأ حسابك <em>بالطريقة المناسبة.</em></h1>
        <p>اختر نوع حسابك، وسنجهز لك نموذج التسجيل المناسب.</p>
      </header>

      <div className="register-role-grid" role="group" aria-label="اختر نوع الحساب">
        {roleOptions.map(({ id, title, description, Icon, note }) => <button type="button" key={id} className={role === id ? 'register-role-card selected' : 'register-role-card'} aria-pressed={role === id} onClick={() => { setRole(id); setError(''); }}>
          <span className="register-role-icon"><Icon size={22}/></span>
          <span className="register-role-copy"><b>{title}</b><small>{description}</small><em>{note}</em></span>
          <span className="register-role-check"><CheckCircle2 size={19}/></span>
        </button>)}
      </div>

      <section className="register-form-card">
        <div className="register-form-heading">
          <span className="register-form-icon"><selectedRole.Icon size={20}/></span>
          <div><h2>إنشاء حساب {selectedRole.title}</h2><p>{role === 'customer' ? 'أدخل بياناتك الأساسية لإنشاء حسابك.' : 'أدخل بيانات المالك والنشاط التجاري لطلب فتح الحساب.'}</p></div>
        </div>
        {role !== 'customer' && <div className="register-review-note"><Building2 size={17}/><span>سيتم تفعيل حساب التاجر بعد مراجعة بيانات النشاط واعتمادها من إدارة المنصة.</span></div>}

        <form className="register-form" onSubmit={submit} noValidate>
          <div className="register-field-grid">
            <label> {role === 'customer' ? 'الاسم الكامل' : 'اسم المالك أو المسؤول'}
              <input value={form.fullName} onChange={event => update('fullName', event.target.value)} placeholder="أدخل الاسم الكامل" autoComplete="name"/>
            </label>
            {role !== 'customer' && <>
              <label>اسم {role === 'wholesale' ? 'الشركة أو المؤسسة' : 'المتجر'}
                <input value={form.businessName} onChange={event => update('businessName', event.target.value)} placeholder={role === 'wholesale' ? 'اسم النشاط التجاري' : 'اسم المتجر'} autoComplete="organization"/>
              </label>
              <label>نوع النشاط التجاري
                <input value={form.activity} onChange={event => update('activity', event.target.value)} placeholder="مثال: مواد غذائية، ملابس، إلكترونيات"/>
              </label>
            </>}
            <label>رقم الجوال
              <input type="tel" inputMode="tel" value={form.phone} onChange={event => update('phone', event.target.value)} placeholder="أدخل رقم الجوال" autoComplete="tel"/>
            </label>
            <label>البريد الإلكتروني <span>اختياري</span>
              <input type="email" value={form.email} onChange={event => update('email', event.target.value)} placeholder="name@example.com" autoComplete="email" dir="ltr"/>
            </label>
            {role !== 'customer' && <label>المدينة
              <input value={form.city} onChange={event => update('city', event.target.value)} placeholder="المدينة"/>
            </label>}
            <label className="register-password-label">كلمة المرور
              <span className="register-password-wrap"><input type={showPassword ? 'text' : 'password'} value={form.password} onChange={event => update('password', event.target.value)} placeholder="8 أحرف أو أرقام على الأقل" autoComplete="new-password"/><button type="button" aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></span>
            </label>
          </div>
          {error && <p className="register-error" role="alert">{error}</p>}
          <button className="register-submit" type="submit">إنشاء الحساب <ArrowLeft size={17}/></button>
        </form>
        <p className="register-login">لديك حساب بالفعل؟ <button type="button" onClick={onLogin}>تسجيل الدخول</button></p>
        <p className="register-disclaimer">هذه واجهة تسجيل أولية؛ لن يتم حفظ البيانات أو إنشاء حساب فعلي قبل ربط خدمة المصادقة.</p>
      </section>
    </section>
  </main>;
}
