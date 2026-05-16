// ==================== 科目列表 ====================
const SUBJECTS = [
  { value: '', label: '全部科目' },
  { value: 'math', label: '数学' },
  { value: 'chinese', label: '语文' },
  { value: 'english', label: '英语' },
  { value: 'physics', label: '物理' },
  { value: 'chemistry', label: '化学' },
  { value: 'biology', label: '生物' },
  { value: 'history', label: '历史' },
  { value: 'geography', label: '地理' },
  { value: 'politics', label: '政治' },
  { value: 'piano', label: '钢琴' },
  { value: 'painting', label: '美术' },
  { value: 'calligraphy', label: '书法' },
  { value: 'programming', label: '编程' }
]

// ==================== 年级列表 ====================
const GRADES = [
  { value: '', label: '全部年级' },
  { value: 'preschool', label: '学龄前' },
  { value: 'grade1', label: '小学一年级' },
  { value: 'grade2', label: '小学二年级' },
  { value: 'grade3', label: '小学三年级' },
  { value: 'grade4', label: '小学四年级' },
  { value: 'grade5', label: '小学五年级' },
  { value: 'grade6', label: '小学六年级' },
  { value: 'grade7', label: '初一' },
  { value: 'grade8', label: '初二' },
  { value: 'grade9', label: '初三' },
  { value: 'grade10', label: '高一' },
  { value: 'grade11', label: '高二' },
  { value: 'grade12', label: '高三' }
]

// ==================== 地区列表 ====================
const AREAS = [
  { value: '', label: '全部地区' },
  { value: 'dongcheng', label: '东城区' },
  { value: 'xicheng', label: '西城区' },
  { value: 'chaoyang', label: '朝阳区' },
  { value: 'haidian', label: '海淀区' },
  { value: 'fengtai', label: '丰台区' },
  { value: 'shijingshan', label: '石景山区' },
  { value: 'tongzhou', label: '通州区' },
  { value: 'daxing', label: '大兴区' },
  { value: 'changping', label: '昌平区' }
]

// ==================== 价格区间 ====================
const PRICE_BRACKETS = [
  { value: '', label: '全部价格', min: null, max: null },
  { value: '0-100', label: '¥100/小时以下', min: 0, max: 100 },
  { value: '100-200', label: '¥100-200/小时', min: 100, max: 200 },
  { value: '200-300', label: '¥200-300/小时', min: 200, max: 300 },
  { value: '300+', label: '¥300/小时以上', min: 300, max: null }
]

// ==================== 评分选项 ====================
const RATING_OPTIONS = [
  { value: 0, label: '全部评分' },
  { value: 4.5, label: '4.5分以上' },
  { value: 4, label: '4.0分以上' },
  { value: 3, label: '3.0分以上' }
]

// ==================== 排序选项 ====================
const TEACHER_SORT_OPTIONS = [
  { value: 'default', label: '综合排序' },
  { value: 'price_asc', label: '价格从低到高' },
  { value: 'price_desc', label: '价格从高到低' },
  { value: 'rating', label: '评分最高' }
]

const DEMAND_SORT_OPTIONS = [
  { value: 'latest', label: '最新发布' },
  { value: 'budget_desc', label: '预算从高到低' },
  { value: 'budget_asc', label: '预算从低到高' }
]

// ==================== 订单状态 ====================
const ORDER_STATUS = {
  active: { label: '进行中', color: '#4A90D9' },
  completed: { label: '已完成', color: '#34C759' },
  cancelled: { label: '已取消', color: '#FF3B30' },
  pending: { label: '待确认', color: '#FF9500' }
}

// ==================== 交易类型 ====================
const TRANSACTION_TYPES = [
  { value: 'all', label: '全部' },
  { value: 'topup', label: '充值' },
  { value: 'payment', label: '支付' },
  { value: 'income', label: '收入' },
  { value: 'withdraw', label: '提现' },
  { value: 'refund', label: '退款' }
]

// ==================== 提现状态 ====================
const WITHDRAW_STATUS = {
  pending: { label: '处理中', color: '#FF9500' },
  success: { label: '已到账', color: '#34C759' },
  failed: { label: '失败', color: '#FF3B30' }
}

// ==================== 学历选项 ====================
const EDUCATION_OPTIONS = [
  { value: 'associate', label: '大专' },
  { value: 'bachelor', label: '本科' },
  { value: 'master', label: '硕士' },
  { value: 'phd', label: '博士' },
  { value: 'other', label: '其他' }
]

// ==================== 科目缩略名映射 ====================
const SUBJECT_SHORT_MAP = {
  math: '数学', chinese: '语文', english: '英语',
  physics: '物理', chemistry: '化学', biology: '生物',
  history: '历史', geography: '地理', politics: '政治',
  piano: '钢琴', painting: '美术', calligraphy: '书法',
  programming: '编程'
}

const GRADE_SHORT_MAP = {
  preschool: '学龄前',
  grade1: '一年级', grade2: '二年级', grade3: '三年级',
  grade4: '四年级', grade5: '五年级', grade6: '六年级',
  grade7: '初一', grade8: '初二', grade9: '初三',
  grade10: '高一', grade11: '高二', grade12: '高三'
}

module.exports = {
  SUBJECTS,
  GRADES,
  AREAS,
  PRICE_BRACKETS,
  RATING_OPTIONS,
  TEACHER_SORT_OPTIONS,
  DEMAND_SORT_OPTIONS,
  ORDER_STATUS,
  TRANSACTION_TYPES,
  WITHDRAW_STATUS,
  EDUCATION_OPTIONS,
  SUBJECT_SHORT_MAP,
  GRADE_SHORT_MAP
}
