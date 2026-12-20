/* ==================================================================
   تحقق من بيانات الشيك أوت: دالة نقية (pure) سهلة الاختبار،
   وبتستخدم نفس القواعد في الواجهة وفي الاختبارات اليدوية.
   ================================================================== */

export const governorates = [
  'القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الدقهلية', 'الشرقية', 'المنوفية',
  'الغربية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس',
  'شمال سيناء', 'جنوب سيناء', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج',
  'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const egyptMobilePattern = /^01[0125]\d{8}$/

export const emptyCheckout = {
  fullName: '',
  phone: '',
  email: '',
  governorate: '',
  address: '',
  notes: '',
  payment: 'cod',
}

export function validateCheckout(values) {
  const errors = {}

  const name = values.fullName.trim()
  if (!name) errors.fullName = 'اكتب اسمك الكامل'
  else if (name.length < 3) errors.fullName = 'الاسم قصير أوي — اكتب الاسم الأول واسم العيلة'

  const phone = values.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = 'رقم الموبايل مطلوب'
  else if (!egyptMobilePattern.test(phone)) errors.phone = 'رقم مصري من 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015'

  const email = values.email.trim()
  if (!email) errors.email = 'الإيميل مطلوب عشان نبعتلك تأكيد الطلب'
  else if (!emailPattern.test(email)) errors.email = 'صيغة الإيميل مش صح'

  if (!values.governorate) errors.governorate = 'اختار المحافظة'

  const address = values.address.trim()
  if (!address) errors.address = 'اكتب العنوان بالتفصيل'
  else if (address.length < 10) errors.address = 'العنوان ناقص — اكتب الشارع ورقم العمارة والدور'

  if (values.notes.length > 300) errors.notes = 'الملاحظات أطول من 300 حرف'

  if (!['cod', 'transfer'].includes(values.payment)) errors.payment = 'اختار طريقة دفع'

  return errors
}

export const hasErrors = (errors) => Object.keys(errors).length > 0
