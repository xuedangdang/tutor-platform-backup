/**
 * Validate 11-digit Chinese mobile phone number
 */
function validatePhone(phone) {
  if (!phone) return '请输入手机号'
  if (!/^1[3-9]\d{9}$/.test(phone)) return '请输入正确的手机号'
  return ''
}

/**
 * Validate 6-digit verification code
 */
function validateCode(code) {
  if (!code) return '请输入验证码'
  if (!/^\d{6}$/.test(code)) return '请输入6位验证码'
  return ''
}

/**
 * Validate required text input
 */
function validateRequired(value, fieldName) {
  if (!value || !value.trim()) return `请输入${fieldName}`
  return ''
}

/**
 * Validate amount (price, topup, withdraw)
 */
function validateAmount(value, max) {
  const num = parseFloat(value)
  if (isNaN(num)) return '请输入有效金额'
  if (num <= 0) return '金额必须大于0'
  if (num < 1) return '最低金额为1元'
  if (max !== undefined && num > max) return `单次最多提现¥${max}`
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return '最多两位小数'
  return ''
}

/**
 * Validate name (2-20 chars)
 */
function validateName(name) {
  if (!name || !name.trim()) return '请输入姓名'
  if (name.length < 2) return '姓名至少2个字符'
  if (name.length > 20) return '姓名不能超过20个字符'
  return ''
}

/**
 * Validate bank card number (16-19 digits)
 */
function validateBankCard(cardNo) {
  if (!cardNo) return '请输入银行卡号'
  if (!/^\d{16,19}$/.test(cardNo.replace(/\s/g, ''))) return '请输入正确的银行卡号'
  return ''
}

module.exports = {
  validatePhone,
  validateCode,
  validateRequired,
  validateAmount,
  validateName,
  validateBankCard
}
