const { SUBJECTS, GRADES, AREAS } = require('./constants')

// ==================== Helper ====================
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms || randomDelay()))
}

function randomDelay() {
  return 300 + Math.random() * 500
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomSubset(arr, min, max) {
  const count = randomInt(min, max)
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

function generateId() {
  return `id_${Date.now()}_${randomInt(1000, 9999)}`
}

// ==================== Mock Data Generators ====================

const FIRST_NAMES = ['张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴', '林', '孙', '郑', '马', '朱', '胡', '郭', '何', '高', '罗']
const LAST_NAMES_M = ['伟', '强', '磊', '军', '勇', '杰', '涛', '明', '辉', '鹏', '浩', '宇', '峰', '博', '文']
const LAST_NAMES_F = ['芳', '敏', '静', '丽', '娟', '艳', '娜', '霞', '秀英', '玲', '萍', '红', '婷', '雪', '洁']

function generateTeacherName() {
  return randomPick(FIRST_NAMES) + randomPick([...LAST_NAMES_M, ...LAST_NAMES_F])
}

const UNIVERSITIES = [
  '北京大学', '清华大学', '复旦大学', '上海交通大学', '南京大学',
  '浙江大学', '武汉大学', '北京师范大学', '华东师范大学', '华中师范大学',
  '中国科学技术大学', '南开大学', '中山大学', '西安交通大学', '哈尔滨工业大学'
]

const CERTIFICATIONS = [
  '教师资格证', '普通话等级证书', '英语专业八级', '雅思7.5分',
  '托福110分', '全国数学竞赛一等奖', '省级优秀教师', '心理咨询师证书',
  '钢琴十级', '美术教师资格证'
]

const REVIEW_TAGS = [
  '耐心细致', '讲解清晰', '幽默风趣', '认真负责', '知识点透彻',
  '因材施教', '善于引导', '方法独特', '提分明显', '亲和力强'
]

function generateTeacherProfile(userId) {
  const subjects = randomSubset(SUBJECTS.filter(s => s.value), 1, 3)
  const grades = randomSubset(GRADES.filter(g => g.value), 2, 5)
  const hourlyRate = randomInt(80, 400)
  const rating = parseFloat((3.5 + Math.random() * 1.5).toFixed(1))

  return {
    userId,
    name: generateTeacherName(),
    avatar: '',
    phone: `138${randomInt(10000000, 99999999)}`,
    role: 'teacher',
    location: randomPick(AREAS.filter(a => a.value)),
    teacherProfile: {
      subjects: subjects.map(s => {
        const grade = randomPick(grades)
        return {
          subject: s.value,
          subjectName: s.label,
          grade: grade.value,
          gradeName: grade.label,
          price: hourlyRate + randomInt(-20, 50)
        }
      }),
      bio: `${randomInt(3, 10)}年教学经验，专注${subjects.map(s => s.label).join('/')}辅导。教学风格生动有趣，善于发现学生薄弱环节，制定针对性提升方案。已辅导${randomInt(50, 300)}名学生，深受好评。`,
      education: randomPick(['本科', '硕士', '博士']),
      university: randomPick(UNIVERSITIES),
      experience: `曾在${randomPick(['知名培训机构', '重点中学', '国际学校'])}任教${randomInt(2, 5)}年，累计授课${randomInt(1000, 8000)}小时。`,
      certifications: randomSubset(CERTIFICATIONS, 1, 4),
      rating,
      reviewCount: randomInt(5, 80),
      totalOrders: randomInt(20, 200),
      badges: rating >= 4.5 ? ['verified', 'top-rated'] : ['verified']
    }
  }
}

function generateParentProfile(userId) {
  return {
    userId,
    name: generateTeacherName(),
    avatar: '',
    phone: `139${randomInt(10000000, 99999999)}`,
    role: 'parent',
    location: randomPick(AREAS.filter(a => a.value)),
    parentProfile: {
      childName: randomPick(['小明', '小红', '小华', '浩浩', '婷婷', '乐乐', '聪聪', '萌萌']),
      childGrade: randomPick(GRADES.filter(g => g.value).slice(3)),
      childSchool: randomPick(['实验小学', '第二小学', '第一中学', '外国语学校', '育才学校', '实验中学']),
      address: randomPick(['朝阳区望京花园', '海淀区中关村', '西城区金融街', '东城区和平里', '丰台区方庄']),
      publishedDemands: 0,
      totalOrders: randomInt(1, 15)
    }
  }
}

function generateDemand(publisherProfile) {
  const subject = randomPick(SUBJECTS.filter(s => s.value))
  const grade = randomPick(GRADES.filter(g => g.value))
  const areas = AREAS.filter(a => a.value)
  const area = randomPick(areas)
  const budgetMin = randomInt(80, 200)
  const budgetMax = budgetMin + randomInt(50, 200)

  const goalsList = [
    '提高考试成绩，冲刺班级前十',
    '培养学习兴趣，打好基础',
    '备战中考/高考，系统复习',
    '查漏补缺，攻克薄弱知识点',
    '提升学科素养，培养思维能力',
    '跟上学校教学进度，掌握重点难点'
  ]

  const schedules = [
    '周六下午 14:00-16:00',
    '周日上午 9:00-11:00',
    '周一至周五晚上 18:00-20:00',
    '周六上午 10:00-12:00',
    '灵活安排，具体协商'
  ]

  return {
    id: generateId(),
    publisherId: publisherProfile.userId,
    publisherName: publisherProfile.name,
    publisherAvatar: publisherProfile.avatar,
    subject: subject.value,
    subjectName: subject.label,
    grade: grade.value,
    gradeName: grade.label,
    location: area.value,
    locationName: area.label,
    budgetMin,
    budgetMax,
    schedule: randomPick(schedules),
    goals: randomPick(goalsList),
    description: `${grade.label}学生，${subject.label}成绩中等偏下，希望找一位经验丰富的老师${randomPick(['系统辅导', '专项提升', '作业辅导', '考前冲刺'])}。学生性格${randomPick(['活泼开朗', '认真踏实', '偏内向需要引导', '聪明但不够专注'])}，希望老师能够${randomPick(['因材施教', '严格要求', '寓教于乐', '循序渐进'])}。`,
    contactPhone: publisherProfile.phone,
    status: randomPick(['open', 'open', 'open', 'matched']),
    publishTime: new Date(Date.now() - randomInt(0, 30) * 86400000).toISOString(),
    applicantCount: randomInt(0, 8)
  }
}

function generateTransaction(userId, type, amount) {
  const descriptions = {
    topup: '账户充值',
    payment: '课时费支付',
    income: '课时收入',
    withdraw: '提现',
    refund: '退款'
  }
  return {
    id: generateId(),
    userId,
    type,
    amount,
    description: descriptions[type] || type,
    status: randomPick(['success', 'success', 'success', 'pending']),
    createdAt: new Date(Date.now() - randomInt(0, 60) * 86400000).toISOString()
  }
}

function generateReview(reviewerName, rating) {
  return {
    id: generateId(),
    userAvatar: '',
    userName: reviewerName || generateTeacherName(),
    rating: rating || parseFloat((3.0 + Math.random() * 2.0).toFixed(1)),
    content: randomPick([
      '老师讲得特别清楚，我家孩子数学进步很大，从70分提高到95分！',
      '非常认真负责的老师，每次上课都会提前备课，课后还会发总结。',
      '性格特别好，孩子很喜欢上课，主动要求多上一节。',
      '知识点讲得很透彻，孩子说比学校老师讲得更容易理解。',
      '教学经验丰富，能快速发现孩子的问题并给出针对性的练习。',
      '沟通很顺畅，会根据孩子的情况调整教学进度。推荐！'
    ]),
    createdAt: new Date(Date.now() - randomInt(0, 90) * 86400000).toISOString(),
    tags: randomSubset(REVIEW_TAGS, 2, 4)
  }
}

function generateConversation(userId, otherUserId, otherName, lastMsg) {
  return {
    id: generateId(),
    participants: [userId, otherUserId],
    otherUserName: otherName,
    otherAvatar: '',
    lastMessage: lastMsg || randomPick([
      '好的，那我们周六见！',
      '请问您什么时间方便上课？',
      '孩子最近进步很大，谢谢老师！',
      '我先看看您的资料，稍后联系。',
      '没问题，这个时间可以的。'
    ]),
    unreadCount: randomInt(0, 3),
    updatedAt: new Date(Date.now() - randomInt(0, 7) * 86400000).toISOString()
  }
}

function generateMessage(conversationId, senderId, content) {
  return {
    id: generateId(),
    conversationId,
    senderId,
    content: content || randomPick([
      '您好，看到您的资料很不错',
      '请问周六下午方便试课吗？',
      '可以的，150元/小时可以接受',
      '孩子现在初二，数学基础不太好',
      '好的，那我先准备一下课程内容',
      '地址发您了，请查收',
      '谢谢老师，孩子很喜欢您的课'
    ]),
    type: 'text',
    createdAt: new Date(Date.now() - randomInt(0, 3) * 86400000).toISOString()
  }
}

// ==================== Mock Database ====================
const sessionUserId = 'mock_user_001'
const sessionRole = 'parent' // default role for mock session

function createMockDB() {
  // Create teacher users
  const teacherProfiles = []
  for (let i = 0; i < 20; i++) {
    const userId = `teacher_${i + 1}`
    const profile = generateTeacherProfile(userId)
    profile.id = userId
    teacherProfiles.push(profile)
  }

  // Create parent profiles for demand publishers
  const parentProfiles = []
  for (let i = 0; i < 10; i++) {
    const userId = `parent_${i + 1}`
    const profile = generateParentProfile(userId)
    profile.id = userId
    parentProfiles.push(profile)
  }

  // Generate demands
  const demands = []
  for (let i = 0; i < 20; i++) {
    const publisher = randomPick(parentProfiles)
    const demand = generateDemand(publisher)
    demands.push(demand)
  }

  // Generate reviews for each teacher
  const reviewsByTeacher = {}
  teacherProfiles.forEach(t => {
    const count = t.teacherProfile.reviewCount
    const reviews = []
    const actualCount = Math.min(count, 10)
    for (let i = 0; i < actualCount; i++) {
      reviews.push(generateReview(randomPick(parentProfiles).name, t.teacherProfile.rating))
    }
    reviewsByTeacher[t.id] = reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  })

  // Generate transactions
  const transactions = []
  for (let i = 0; i < 30; i++) {
    const type = randomPick(['topup', 'payment', 'income', 'withdraw', 'refund'])
    const amount = type === 'topup' ? randomPick([100, 200, 500, 1000])
      : type === 'income' ? randomInt(80, 400)
        : type === 'withdraw' ? randomInt(200, 1000)
          : type === 'payment' ? -randomInt(80, 400)
            : randomInt(50, 200)
    transactions.push(generateTransaction(sessionUserId, type, amount))
  }
  transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  // Generate conversations
  const conversations = []
  for (let i = 0; i < 8; i++) {
    const other = randomPick(teacherProfiles)
    conversations.push(generateConversation(sessionUserId, other.id, other.name))
  }
  conversations.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))

  // Generate withdrawal records
  const withdrawals = []
  for (let i = 0; i < 5; i++) {
    withdrawals.push({
      id: generateId(),
      userId: sessionUserId,
      amount: randomPick([200, 500, 800, 1000, 1500]),
      accountType: randomPick(['wechat', 'bank']),
      accountName: '张三',
      maskedAccount: '**** **** **** 7890',
      status: randomPick(['success', 'success', 'success', 'pending', 'failed']),
      createdAt: new Date(Date.now() - randomInt(0, 60) * 86400000).toISOString()
    })
  }
  withdrawals.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  // Generate orders
  const orders = []
  for (let i = 0; i < 6; i++) {
    const teacher = randomPick(teacherProfiles)
    const firstSubject = teacher.teacherProfile.subjects[0]
    orders.push({
      id: generateId(),
      teacherId: teacher.id,
      teacherName: teacher.name,
      teacherAvatar: teacher.avatar,
      parentId: sessionUserId,
      subject: firstSubject.subject,
      subjectName: firstSubject.subjectName,
      grade: firstSubject.grade,
      gradeName: firstSubject.gradeName,
      schedule: randomPick(['周六下午14:00-16:00', '周日上午9:00-11:00', '周一至周五18:00-20:00']),
      price: firstSubject.price,
      status: randomPick(['active', 'active', 'completed', 'completed', 'cancelled']),
      createdAt: new Date(Date.now() - randomInt(0, 30) * 86400000).toISOString()
    })
  }

  return {
    users: {
      [sessionUserId]: {
        id: sessionUserId,
        name: '张明',
        avatar: '',
        phone: '13800138000',
        role: sessionRole,
        location: AREAS[4],
        teacherProfile: teacherProfiles[0].teacherProfile, // also has a teacher profile for testing
        parentProfile: parentProfiles[0].parentProfile,
        createdAt: '2024-01-15T08:00:00Z'
      }
    },
    teachers: teacherProfiles,
    parents: parentProfiles,
    demands,
    orders,
    transactions,
    reviewsByTeacher,
    conversations,
    messagesByConversation: {}, // populated lazily
    withdrawals,
    withdrawalAccounts: {
      [sessionUserId]: { bound: false, account: null }
    }
  }
}

const MOCK_DB = createMockDB()

// ==================== Mock API Implementations ====================

function mockSendVerifyCode(phone) {
  return delay().then(() => ({ success: true }))
}

function mockLogin(phone, code) {
  return delay().then(() => {
    const isNewUser = phone === '13900000000'
    const user = MOCK_DB.users[sessionUserId]
    if (isNewUser) {
      return { token: 'mock_token_new', isNewUser: true, userId: sessionUserId, role: null, profile: null }
    }
    return { token: 'mock_token_valid', isNewUser: false, userId: sessionUserId, role: user.role, profile: user }
  })
}

function mockSetInitialRole(role, basicInfo) {
  return delay().then(() => {
    const profile = role === 'teacher'
      ? generateTeacherProfile(sessionUserId)
      : generateParentProfile(sessionUserId)
    profile.id = sessionUserId
    profile.name = basicInfo.name || profile.name
    profile.role = role
    MOCK_DB.users[sessionUserId] = profile
    return { profile }
  })
}

function mockGetProfile() {
  return delay().then(() => MOCK_DB.users[sessionUserId])
}

function mockUpdateProfile(updates) {
  return delay().then(() => {
    Object.assign(MOCK_DB.users[sessionUserId], updates)
    return { profile: MOCK_DB.users[sessionUserId] }
  })
}

function mockGetTeachers(params) {
  return delay().then(() => {
    const { subject, grade, priceMin, priceMax, ratingMin, sort, page = 1, pageSize = 15 } = params || {}
    let list = [...MOCK_DB.teachers]

    if (subject) {
      list = list.filter(t => t.teacherProfile.subjects.some(s => s.subject === subject))
    }
    if (grade) {
      list = list.filter(t => t.teacherProfile.subjects.some(s => s.grade === grade))
    }
    if (priceMin != null) {
      list = list.filter(t => t.teacherProfile.subjects.some(s => s.price >= priceMin))
    }
    if (priceMax != null) {
      list = list.filter(t => t.teacherProfile.subjects.some(s => s.price <= priceMax))
    }
    if (ratingMin > 0) {
      list = list.filter(t => t.teacherProfile.rating >= ratingMin)
    }

    // Sort
    if (sort === 'price_asc') {
      list.sort((a, b) => Math.min(...a.teacherProfile.subjects.map(s => s.price)) - Math.min(...b.teacherProfile.subjects.map(s => s.price)))
    } else if (sort === 'price_desc') {
      list.sort((a, b) => Math.max(...b.teacherProfile.subjects.map(s => s.price)) - Math.max(...a.teacherProfile.subjects.map(s => s.price)))
    } else if (sort === 'rating') {
      list.sort((a, b) => b.teacherProfile.rating - a.teacherProfile.rating)
    }

    const start = (page - 1) * pageSize
    const paged = list.slice(start, start + pageSize)

    return { list: paged, total: list.length, page, hasMore: start + pageSize < list.length }
  })
}

function mockGetTeacherDetail(id) {
  return delay().then(() => {
    const teacher = MOCK_DB.teachers.find(t => t.id === id)
    if (!teacher) throw { code: 404, message: '老师不存在' }
    const reviews = MOCK_DB.reviewsByTeacher[id] || []
    return { ...teacher, reviews: reviews.slice(0, 3), totalReviews: reviews.length }
  })
}

function mockGetTeacherReviews(id, page = 1, pageSize = 10) {
  return delay().then(() => {
    const reviews = MOCK_DB.reviewsByTeacher[id] || []
    const start = (page - 1) * pageSize
    const paged = reviews.slice(start, start + pageSize)
    return { list: paged, total: reviews.length, hasMore: start + pageSize < reviews.length }
  })
}

function mockGetDemands(params) {
  return delay().then(() => {
    const { subject, grade, area, budgetMin, budgetMax, sort, page = 1, pageSize = 15 } = params || {}
    let list = [...MOCK_DB.demands]

    if (subject) list = list.filter(d => d.subject === subject)
    if (grade) list = list.filter(d => d.grade === grade)
    if (area) list = list.filter(d => d.location === area)
    if (budgetMin != null) list = list.filter(d => d.budgetMax >= budgetMin)
    if (budgetMax != null) list = list.filter(d => d.budgetMin <= budgetMax)

    if (sort === 'budget_desc') list.sort((a, b) => b.budgetMax - a.budgetMax)
    else if (sort === 'budget_asc') list.sort((a, b) => a.budgetMax - b.budgetMax)
    else list.sort((a, b) => new Date(b.publishTime) - new Date(a.publishTime))

    const start = (page - 1) * pageSize
    const paged = list.slice(start, start + pageSize)
    return { list: paged, total: list.length, hasMore: start + pageSize < list.length }
  })
}

function mockGetDemandDetail(id) {
  return delay().then(() => {
    const demand = MOCK_DB.demands.find(d => d.id === id)
    if (!demand) throw { code: 404, message: '需求不存在' }
    return demand
  })
}

function mockPublishDemand(data) {
  return delay().then(() => {
    const demand = {
      ...data,
      id: generateId(),
      publisherId: sessionUserId,
      publisherName: MOCK_DB.users[sessionUserId].name,
      publisherAvatar: '',
      status: 'open',
      publishTime: new Date().toISOString(),
      applicantCount: 0
    }
    MOCK_DB.demands.unshift(demand)
    return { demand }
  })
}

function mockApplyDemand(demandId, application) {
  return delay().then(() => {
    const demand = MOCK_DB.demands.find(d => d.id === demandId)
    if (!demand) throw { code: 404, message: '需求不存在' }
    demand.applicantCount = (demand.applicantCount || 0) + 1
    return { success: true }
  })
}

function mockGetOrders(params) {
  return delay().then(() => {
    const { status, page = 1, pageSize = 10 } = params || {}
    let list = MOCK_DB.orders
    if (status && status !== 'all') list = list.filter(o => o.status === status)
    const start = (page - 1) * pageSize
    const paged = list.slice(start, start + pageSize)
    return { list: paged, total: list.length, hasMore: start + pageSize < list.length }
  })
}

function mockGetOrderDetail(id) {
  return delay().then(() => {
    const order = MOCK_DB.orders.find(o => o.id === id)
    if (!order) throw { code: 404, message: '订单不存在' }
    return order
  })
}

function mockCreateOrder(data) {
  return delay().then(() => {
    const teacher = MOCK_DB.teachers.find(t => t.id === data.teacherId)
    const order = {
      ...data,
      id: generateId(),
      teacherName: teacher.name,
      teacherAvatar: teacher.avatar,
      parentId: sessionUserId,
      price: teacher.teacherProfile.subjects[0].price,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    MOCK_DB.orders.unshift(order)
    return { order }
  })
}

function mockCancelOrder(orderId, reason) {
  return delay().then(() => {
    const order = MOCK_DB.orders.find(o => o.id === orderId)
    if (order) order.status = 'cancelled'
    return { success: true }
  })
}

function mockGetWallet() {
  return delay().then(() => {
    const txs = MOCK_DB.transactions
    const successTxs = txs.filter(t => t.status === 'success')
    const income = successTxs.filter(t => ['topup', 'income', 'refund'].includes(t.type)).reduce((s, t) => s + t.amount, 0)
    const expense = successTxs.filter(t => ['payment', 'withdraw'].includes(t.type)).reduce((s, t) => s + Math.abs(t.amount), 0)
    const pendingWithdraw = txs.filter(t => t.type === 'withdraw' && t.status === 'pending').reduce((s, t) => s + Math.abs(t.amount), 0)

    return { balance: income - expense, totalIncome: income, totalExpense: expense, pendingWithdraw }
  })
}

function mockGetTransactions(params) {
  return delay().then(() => {
    const { type, page = 1, pageSize = 15 } = params || {}
    let list = MOCK_DB.transactions
    if (type && type !== 'all') list = list.filter(t => t.type === type)
    const start = (page - 1) * pageSize
    const paged = list.slice(start, start + pageSize)
    return { list: paged, total: list.length, hasMore: start + pageSize < list.length }
  })
}

function mockTopUp(amount) {
  return delay().then(() => {
    const tx = generateTransaction(sessionUserId, 'topup', amount)
    tx.status = 'success'
    tx.createdAt = new Date().toISOString()
    MOCK_DB.transactions.unshift(tx)
    return { orderId: generateId(), paymentParams: {} }
  })
}

function mockGetWithdrawAccount() {
  return delay().then(() => MOCK_DB.withdrawalAccounts[sessionUserId] || { bound: false, account: null })
}

function mockBindWithdrawAccount(data) {
  return delay().then(() => {
    MOCK_DB.withdrawalAccounts[sessionUserId] = {
      bound: true,
      account: {
        type: data.type,
        maskedAccount: data.accountNumber.slice(-4).padStart(data.accountNumber.length, '*')
      }
    }
    return { success: true }
  })
}

function mockWithdraw(amount) {
  return delay(800).then(() => {
    const tx = generateTransaction(sessionUserId, 'withdraw', -amount)
    tx.status = 'pending'
    tx.createdAt = new Date().toISOString()
    MOCK_DB.transactions.unshift(tx)
    const withdrawal = {
      id: generateId(),
      userId: sessionUserId,
      amount,
      accountType: 'wechat',
      maskedAccount: '**** **** **** 7890',
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    MOCK_DB.withdrawals.unshift(withdrawal)
    return { withdrawalId: withdrawal.id, status: 'pending' }
  })
}

function mockGetWithdrawals(page = 1, pageSize = 10) {
  return delay().then(() => {
    const start = (page - 1) * pageSize
    const paged = MOCK_DB.withdrawals.slice(start, start + pageSize)
    return { list: paged, total: MOCK_DB.withdrawals.length, hasMore: start + pageSize < MOCK_DB.withdrawals.length }
  })
}

function mockGetConversations(page = 1, pageSize = 20) {
  return delay().then(() => {
    const start = (page - 1) * pageSize
    const paged = MOCK_DB.conversations.slice(start, start + pageSize)
    const unreadTotal = MOCK_DB.conversations.reduce((s, c) => s + c.unreadCount, 0)
    return { list: paged, unreadTotal, hasMore: start + pageSize < MOCK_DB.conversations.length }
  })
}

function mockGetMessages(conversationId, page = 1, pageSize = 20) {
  return delay().then(() => {
    if (!MOCK_DB.messagesByConversation[conversationId]) {
      MOCK_DB.messagesByConversation[conversationId] = Array.from({ length: 15 }, () =>
        generateMessage(conversationId, randomPick([sessionUserId, 'other']))
      ).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    }
    const messages = MOCK_DB.messagesByConversation[conversationId]
    const start = Math.max(0, messages.length - page * pageSize)
    const paged = messages.slice(start, start + pageSize)
    return { list: paged, hasMore: start > 0 }
  })
}

function mockSendMessage(data) {
  return delay(200).then(() => {
    const msg = generateMessage(data.conversationId, sessionUserId, data.content)
    msg.createdAt = new Date().toISOString()
    if (!MOCK_DB.messagesByConversation[data.conversationId]) {
      MOCK_DB.messagesByConversation[data.conversationId] = []
    }
    MOCK_DB.messagesByConversation[data.conversationId].push(msg)
    return { message: msg }
  })
}

function mockSubmitReview(data) {
  return delay().then(() => {
    const review = generateReview(MOCK_DB.users[sessionUserId].name, data.rating)
    review.content = data.content
    review.tags = data.tags || []
    review.id = generateId()
    review.createdAt = new Date().toISOString()
    if (!MOCK_DB.reviewsByTeacher[data.teacherId]) {
      MOCK_DB.reviewsByTeacher[data.teacherId] = []
    }
    MOCK_DB.reviewsByTeacher[data.teacherId].unshift(review)
    return { review }
  })
}

// Expose MOCK_DB for mutation in other modules
function getMockDB() {
  return MOCK_DB
}

module.exports = {
  mockSendVerifyCode,
  mockLogin,
  mockSetInitialRole,
  mockGetProfile,
  mockUpdateProfile,
  mockGetTeachers,
  mockGetTeacherDetail,
  mockGetTeacherReviews,
  mockGetDemands,
  mockGetDemandDetail,
  mockPublishDemand,
  mockApplyDemand,
  mockGetOrders,
  mockGetOrderDetail,
  mockCreateOrder,
  mockCancelOrder,
  mockGetWallet,
  mockGetTransactions,
  mockTopUp,
  mockGetWithdrawAccount,
  mockBindWithdrawAccount,
  mockWithdraw,
  mockGetWithdrawals,
  mockGetConversations,
  mockGetMessages,
  mockSendMessage,
  mockSubmitReview,
  getMockDB
}
