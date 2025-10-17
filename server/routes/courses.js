const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const auth = require('../middleware/auth');

// الحصول على جميع الدورات
router.get('/', async (req, res) => {
  try {
    const { level, search, sort } = req.query;
    let query = {};
    
    // تصفية حسب المستوى
    if (level) {
      query.level = level;
    }
    
    // البحث في العنوان والوصف
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // الترتيب
    let sortOption = {};
    if (sort === 'price') {
      sortOption.price = 1;
    } else if (sort === 'rating') {
      sortOption['rating.average'] = -1;
    } else {
      sortOption.createdAt = -1;
    }

    const courses = await Course.find(query)
      .sort(sortOption)
      .populate('instructor', 'name email');
      
    res.json(courses);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// إنشاء دورة جديدة
router.post('/', auth, async (req, res) => {
  try {
    const course = new Course({
      ...req.body,
      instructor: req.user.id
    });
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
});

// الحصول على دورة محددة
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email')
      .populate('students', 'name email');
    
    if (!course) {
      return res.status(404).send({ message: 'الدورة غير موجودة' });
    }
    res.json(course);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// تحديث دورة
router.put('/:id', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).send({ message: 'الدورة غير موجودة' });
    }
    
    // التحقق من أن المستخدم هو المدرس
    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).send({ message: 'غير مصرح لك بتحديث هذه الدورة' });
    }
    
    Object.assign(course, req.body);
    await course.save();
    res.json(course);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
});

// حذف دورة
router.delete('/:id', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).send({ message: 'الدورة غير موجودة' });
    }
    
    // التحقق من أن المستخدم هو المدرس
    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).send({ message: 'غير مصرح لك بحذف هذه الدورة' });
    }
    
    await course.remove();
    res.send({ message: 'تم حذف الدورة بنجاح' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// التسجيل في دورة
router.post('/:id/enroll', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).send({ message: 'الدورة غير موجودة' });
    }
    
    // التحقق من أن الطالب غير مسجل مسبقاً
    if (course.students.includes(req.user.id)) {
      return res.status(400).send({ message: 'أنت مسجل بالفعل في هذه الدورة' });
    }
    
    course.students.push(req.user.id);
    await course.save();
    res.json(course);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = router;
