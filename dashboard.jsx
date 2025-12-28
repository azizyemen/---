import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// البيانات المحللة
const analysisData = {
  "summary": {
    "total_employees": 43,
    "avg_daily_hours": 8.85,
    "avg_weekly_hours": 53.35,
    "avg_break_hours": 0.93,
    "avg_productive_hours": 7.92,
    "avg_productivity_rate": 88.87
  },
  "distributions": {
    "departments": {
      "الادارة": 8,
      "فرع النيسان الرياض": 8,
      "فرع الخليج الثاني": 7,
      "فرع الكوري الرياض": 7,
      "المستودعات الرئيسية": 6,
      "فرع الخليج الاول": 4,
      "فرع جدة": 3
    },
    "job_titles": {
      "بائع": 6,
      "امين صندوق": 2,
      "بائع قطع غيار جديد": 1,
      "مساعد المدير العام او نائبه": 1,
      "مساعد المدير العام / مدير مكتب المدير العام": 1,
      "الموارد البشرية": 1,
      "مدير المستودعات": 1,
      "بائع قطع غيار نيسان": 1,
      "أمين صندوق": 1,
      "مدير فرع نيسان - جدة": 1
    },
    "workload_levels": {
      "عبء عالي": 23,
      "عبء عالي جداً": 9,
      "عبء منخفض": 5,
      "عبء متوسط": 4,
      "عبء منخفض جداً": 2
    },
    "task_categories": {
      "مشتريات": 23,
      "تشغيلية": 27,
      "خدمة عملاء": 15,
      "محاسبية ومالية": 17,
      "إدارية": 15,
      "موارد بشرية": 2,
      "أخرى": 3,
      "تقنية معلومات": 1
    }
  },
  "department_analysis": {
    "daily_hours": {
      "الادارة": 7.75,
      "المستودعات الرئيسية": 8.25,
      "فرع الخليج الاول": 10.0,
      "فرع الخليج الثاني": 10.86,
      "فرع الكوري الرياض": 8.0,
      "فرع النيسان الرياض": 8.38,
      "فرع جدة": 10.0
    },
    "productive_hours": {
      "الادارة": 7.56,
      "المستودعات الرئيسية": 6.92,
      "فرع الخليج الاول": 9.25,
      "فرع الخليج الثاني": 10.83,
      "فرع الكوري الرياض": 6.17,
      "فرع النيسان الرياض": 6.97,
      "فرع جدة": 8.92
    },
    "productivity_rate": {
      "الادارة": 97.66,
      "المستودعات الرئيسية": 83.33,
      "فرع الخليج الاول": 92.5,
      "فرع الخليج الثاني": 99.78,
      "فرع الكوري الرياض": 77.09,
      "فرع النيسان الرياض": 82.42,
      "فرع جدة": 90.83
    },
    "employee_count": {
      "الادارة": 8,
      "المستودعات الرئيسية": 6,
      "فرع الخليج الاول": 4,
      "فرع الخليج الثاني": 7,
      "فرع الكوري الرياض": 7,
      "فرع النيسان الرياض": 8,
      "فرع جدة": 3
    }
  },
  "employees": [
    {
      "id": 0,
      "name": "عادل مبخوت سالم باكور",
      "job_title": "بائع",
      "department": "فرع جدة",
      "daily_hours": 12.0,
      "weekly_hours": 72.0,
      "break_hours": 3.0,
      "productive_hours": 9.0,
      "productivity_rate": 75.0,
      "tasks_description": "مبيعات 60 /10صندوق /20 طلب تحويل مشتروات 10 خدمه عملاء",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي",
      "break_description": "3ساعات"
    },
    {
      "id": 1,
      "name": "عبدالرحمن صلاح صالح الخليفي",
      "job_title": "بائع",
      "department": "فرع الخليج الثاني",
      "daily_hours": 11.0,
      "weekly_hours": 64.0,
      "break_hours": 0.0,
      "productive_hours": 11.0,
      "productivity_rate": 100.0,
      "tasks_description": "1- مباشرة الزبائن وتسعير طلباتهم وليس هناك فتره محددة للوقت وانما يعتمد ذلك على عدد الطلبات \n\nهذه المهمه الأساسية وهناك مهام أخرى ذكرتها في الاستبيان السابق",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "نعم هناك وقت للراحة يومياً من الساعه 1 ضهراً إلى الساعه 3 عصراً"
    },
    {
      "id": 2,
      "name": "علي يسلم صالح باحاج",
      "job_title": "بائع قطع غيار جديد",
      "department": "فرع الخليج الثاني",
      "daily_hours": 10.0,
      "weekly_hours": 60.0,
      "break_hours": 0.0,
      "productive_hours": 10.0,
      "productivity_rate": 100.0,
      "tasks_description": "مشتريات نيسان تجاري اصلي \nساعةونص تقريبا",
      "task_categories": [
        "مشتريات"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "ساعتين من الواحده ضهرا حتى الثالثه عصرا"
    },
    {
      "id": 3,
      "name": "عبدالله احمد باسالم",
      "job_title": "مساعد المدير العام / مدير مكتب المدير العام",
      "department": "الادارة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 1.5,
      "productive_hours": 6.5,
      "productivity_rate": 81.25,
      "tasks_description": "- استلام نقدي فروع الدويرة ومطابقتها وتقييدها وتسليمها للمحاسب تقريبا 5 دقائق. - الفطور 20 دقيقة.\n- تشييك الايميل ومجموعات واتساب العمل والرد قد يستغرق 10دقائق إلى 40دقيقة أحيانا. - في حالة وجود إيداع بالبنك 30 دقيقة الى 60 دقيقة أحيانا حسب الزحمة وموقع البنك. - الدخول حسب الحاجة الى بعض المنصات الحكومية حسب الحاجة فيستغرق من 20 الى 30 دقيقة حسب نوع المعاملة واستقرار خدمة المنصة وقد يمتد أحيانا الى ساعة .\n- استلام مستندات بعض الشحنات وعمل سكانر للمستندات وإرسالها لمكتب التخليص وتفييل المستندات إلكترونيا ويدويا بملف المشتريات 15 دقيقة ..\n- يحصل تواصل أحيانا مع مسؤولي المشتريات اوالمستودعات بخصوص بعض الشحنات (طلب فاتورة، او مرتجع أو زيادة ونقص او توالف او طلب تجميع مصروفات شحنة .... ) و كثيرا مايتم التواصل مع المورد أو شركة الشحن حسب الحالة ويأخذ في المجمل 20 دقيقة إلى 30 دقيقة.\n- بعض الأعمال الأخرى كالتواصل مع بوحسين او بعض الموظفين وإنجاز مايطلب وله علاقة بالعمل كالتراسل مع الموردين او كتصديق الوثائق او متابعة إضافة تأمين شخص أو سيارة او رفع مطالبة على حادث كل هذه الأشياء لا تتعدا 30 دقيقة .\n- صلاة الظهر 25 دقيقة\n- الغداء 20 دقيقة.\n- القيام ببعض معاملات الموارد البشرية كإصدار الرخص وتجديدها ومتابعة البصمة ومطابقتها مع مايرد من رخص واجازات مرضية واعداد والرواتب و كذا مستحقات الإجازة وعمل الخروج والعودة..... يستغرق في المتوسط 20 دقيقة.\n- بعض معاملات الشركات الأخرى في المتوسط 15 دقيقة .\n- صلاة العصر 25 دقيقة.\n- اتصالات واردة من بعض الموظفين سواء استفسار أو غيره يستغرق يومي حوالي 10 إلى 20 دقيقة .\n- توجد بعض الاعمال التي ترد بشكل غير دوري بعضها يأخذ وقت في المتابعة حتى التنفيذ و البعض الآخر دقائق فقط .",
      "task_categories": [
        "مشتريات",
        "محاسبية ومالية",
        "تشغيلية",
        "إدارية",
        "موارد بشرية"
      ],
      "workload_level": "عبء متوسط",
      "break_description": "توجد 20 دقيقة لتناول الفطور و 20 دقيقة للغداء ، و 25 دقيقة لأداء صلاة الظهر و 25 دقيقة لأداء صلاة العصر ."
    },
    {
      "id": 4,
      "name": "عبدالرحمن محمد حسين الخليفي",
      "job_title": "مساعد المدير العام او نائبه",
      "department": "الادارة",
      "daily_hours": 5.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 5.0,
      "productivity_rate": 100.0,
      "tasks_description": "الاشراف والمتابعة في قسم المالية والمحاسبة+ الحسابات البنكية+ متابعة وانجاز الالتزامات اليومية والاسبوعية والشهرية+ اشراف ومتابعة المنصات الحكومية والخدمية+ اشراف عام في قسم الادارة",
      "task_categories": [
        "إدارية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء منخفض",
      "break_description": "وقت الغداء والصلاة"
    },
    {
      "id": 5,
      "name": "عبدالله محمد الحارثي",
      "job_title": "الموارد البشرية",
      "department": "الادارة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "تصفية الاجازات ومنح الاجازات واصدار رخص قوى وتجديد من مقيم وتامين طبي رفع البصمة مسير الرواتب الخصم وغيرها من مايرتبط بالراتب تختلف الاوقات لكل مهمة من ساعه الي اكثر واحيانا نصف ساعة",
      "task_categories": [
        "موارد بشرية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "معنا راحة الفطور وبريك الغداء واوقات الصلاة"
    },
    {
      "id": 6,
      "name": "صالح احمد العريفي",
      "job_title": "مدير المستودعات",
      "department": "المستودعات الرئيسية",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "مهام مختلفه يوجد منه مهام روتينيه ومهام طارئه كلها متعلقه بوضيفتي كمسؤال عن المستودع من التخزين وعمل تقارير و متابعة العاملين الى سلامه المبنى",
      "task_categories": [
        "تشغيلية",
        "إدارية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "وقت الغداء والصلاه"
    },
    {
      "id": 7,
      "name": "عبدالرزاق محمد علي الخليفي",
      "job_title": "بائع قطع غيار نيسان",
      "department": "فرع النيسان الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "مبيعات وادخال مرتجعات وادخال مشتريات وامين عهدة المعرض",
      "task_categories": [
        "مشتريات",
        "تشغيلية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا"
    },
    {
      "id": 8,
      "name": "سالم مساعد محمد الحارثي",
      "job_title": "أمين صندوق",
      "department": "فرع الخليج الثاني",
      "daily_hours": 10.0,
      "weekly_hours": 60.0,
      "break_hours": 0.0,
      "productive_hours": 10.0,
      "productivity_rate": 100.0,
      "tasks_description": "اغلاق الحركة اليوميه خلال ٥ دقائق\nمتابعه فواتير المحلات النقديه",
      "task_categories": [
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "نعم تتضمن وقت راحه ساعتين"
    },
    {
      "id": 10,
      "name": "عبدالله بن صالح بن محمد الصيعري",
      "job_title": "امين صندوق",
      "department": "فرع النيسان الرياض",
      "daily_hours": 9.0,
      "weekly_hours": 54.0,
      "break_hours": 0.0,
      "productive_hours": 9.0,
      "productivity_rate": 100.0,
      "tasks_description": "جرد صندوق المعرض\nتسعير طلبات الزباين\nبيع",
      "task_categories": [
        "مشتريات",
        "تشغيلية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "عندما لا توجد طلبات شراء"
    },
    {
      "id": 11,
      "name": "صالح عبدالله سالم بامنصور",
      "job_title": "مدير فرع نيسان - جدة",
      "department": "فرع جدة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "ما ذكر اعلاه ساعات العمل الرسمية من الصعب تحديد توقيت معين لكل مهمه وما سيذكر أدناه يتم مع سياق العمل مراجعة نواقص الفرع تسعيرة الاصناف عند المورد ودراستها واعتماد فاتورة المشتريات ووضع سعر لها للمبيعات تسعير وتسجيل فواتير مبيعات للعملاء متابعة التحصيل التواصل مع العملاء على حسب الحاجة التواصل مع فريق العمل ومتابعة مهام الفريق مراجعة العهدة مع المندوب",
      "task_categories": [
        "مشتريات",
        "محاسبية ومالية",
        "تشغيلية",
        "خدمة عملاء",
        "إدارية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا يوجد وقت للراحة ما عدا وقت صلاة المغرب"
    },
    {
      "id": 12,
      "name": "صالح احمد سعيد الخليفي",
      "job_title": "مدير فترة",
      "department": "المستودعات الرئيسية",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 8.0,
      "productive_hours": 0.0,
      "productivity_rate": 0.0,
      "tasks_description": "في الوقت الحالي أقوم با هاذي المهام ١-متابعه وطباعه الفواتير المرحله/ الوقت طوال فتره ٢شحن وارسل البضاعه المطلوبه اول بأول كل شي في وقته المحدد حسب الرحله\n٣-استلام البضاعه الوارده / على حسب البضاعه من يوم الي يومين ٤-فحص القطع الوارده واتاكد من سلامتها من التلف / يوم ٥-إعداد تقارير مفصلة إلى المشتريات في تالف أو نقص بضاعه من الموردين /مابين ربع ساعه الي نص ساعه ٦-توجيه الموظفين لأداء المهام المطلوبه منهم/ طوال فتره -٧ الحفاظ على المخزون\n٨-مراقبه سير العمل ٩-التواصل المباشر مع المبيعات في حال وجود ملاحظات",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "إدارية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء منخفض جداً",
      "break_description": "نص ساعه قبل بدايه الداوم ل وجبه الفطور ساعه بريك الظهر ل صلاة الظهر والغداء ولهاذي الساعه والنص غير وقت الدوام الرسمي ٨ ساعات"
    },
    {
      "id": 13,
      "name": "خالد محمد جوهر الخليفي",
      "job_title": "مدير فرع",
      "department": "فرع النيسان الرياض",
      "daily_hours": 9.0,
      "weekly_hours": 54.0,
      "break_hours": 0.0,
      "productive_hours": 9.0,
      "productivity_rate": 100.0,
      "tasks_description": "بيع متابعة المتاخرات ونقوم بمهام الفرع",
      "task_categories": [
        "تشغيلية",
        "إدارية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "فقط الظهر 2 ساعه"
    },
    {
      "id": 14,
      "name": "فهد علي سعيد بامرحول",
      "job_title": "بائع",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 3.0,
      "productive_hours": 5.0,
      "productivity_rate": 62.5,
      "tasks_description": "متابعه طلبات العملاء عرض ارقام معينه للعملاء متابعه تحصيل الديون بتكليف من مدير الفرع",
      "task_categories": [
        "مشتريات",
        "خدمة عملاء"
      ],
      "workload_level": "عبء منخفض",
      "break_description": "نعم 3 ساعات"
    },
    {
      "id": 15,
      "name": "محمد عوض محسن بن فهيد",
      "job_title": "نائب مدير فرع النيسان الجمله بالدويره",
      "department": "فرع النيسان الرياض",
      "daily_hours": 9.0,
      "weekly_hours": 54.0,
      "break_hours": 0.0,
      "productive_hours": 9.0,
      "productivity_rate": 100.0,
      "tasks_description": "بيع قطع الغيار والتعامل مع العملاء وقت الدوام كاملا",
      "task_categories": [
        "تشغيلية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا يوجد راحه وقت العمل"
    },
    {
      "id": 16,
      "name": "طلال طالب عبدالله احمد",
      "job_title": "مدير المشتريات",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.83,
      "productive_hours": 7.17,
      "productivity_rate": 89.62,
      "tasks_description": "المهام نوعين \n1- المهام الدورية \n* أ - مراقبة المخزون وتسجيل النواقص.\n* ب - التواصل مع فريق المبيعات لمعرفة احوال السوق من حيث الاسعار والجديد.\n2 - المهام غير الدورية\n* أ - الطلبات والزمن المستغرق حسب نوع الطلب\n- طلبات تستغرق يوم.\n- طلبات تستغرق يومين واكثر.\n- طلبات تستغرق اسبوع.\n* ب - تسعير وتعميد الطلبات وتستغرق زمن حسب نوع الطلب\n* ت - ادخال الفواتير \nالوقت المستغرق لادخال الفواتير على حسب الفواتير\n- فواتير تستغرق من ساعة الى اربعة ساعات.\n - فواتير تستغرق من يوم الى يومين.\n - فواتير تستغرق اسبوع.\n* ج - عمل تقرير المرتجعات والزوائد.\n* د - الشغل علي الكاتلوج لفتح الاصناف الجديدة \nالسيارة الواحدة تستغرق من يومين الى ثلاثة ايام. \n* ذ - متابعة الاصناف الراكدة وبطيئة الحركة وعمل الحلول لها.",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "إدارية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء متوسط",
      "break_description": "اوقات الصلاة نصف ساعة.\nوقت الغداء من 15 - 20 دقيقة."
    },
    {
      "id": 17,
      "name": "عبدالمجيد أحمد سعيد الخليفي",
      "job_title": "بائع",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 3.0,
      "productive_hours": 5.0,
      "productivity_rate": 62.5,
      "tasks_description": "مبيعات الوقت المستغرق من 5 الى 15 دقيقة",
      "task_categories": [
        "تشغيلية"
      ],
      "workload_level": "عبء منخفض",
      "break_description": "نعم 3 ساعات"
    },
    {
      "id": 18,
      "name": "علي محمد عبدالله محسن النميري",
      "job_title": "مندوب مبيعات",
      "department": "الادارة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "الحصول على عملاء جدد تقيم السوق تكريم عملاء زيارة متكررة لجميع مناطق المملكة في حالة تعثر اي عميل الذهاب اليه تحصيل مستمر الحصول على موردين جدد مثل فرع الخليج قابوس اتيت له ب ٣ موردين مازدا والبحث لهم على اي طلب مساعدة الادارة في اي طلب خارج المهام مثل الذهاب للبنك او التقديرات في حالة حادث لأسمح الله حيث ان النميري لدى الشركة سيف تحت اي طلب يوكل له",
      "task_categories": [
        "مشتريات",
        "خدمة عملاء",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "بنسبة كوني مندوب لا وقت لدوامي احيانا امسك خط طول اليل من اجل اكون الصباح في الصناعية وكمان اجلس إلى ان تقفل الصناعية وامسك خط خارج وقت الدوام حيث ان اسفر قطعة من جهنم لحديث الرسول صلى الله عليه وسلم"
    },
    {
      "id": 19,
      "name": "سالم علي سالم باجيل",
      "job_title": "سايق",
      "department": "فرع الخليج الثاني",
      "daily_hours": 12.0,
      "weekly_hours": 72.0,
      "break_hours": 0.0,
      "productive_hours": 12.0,
      "productivity_rate": 100.0,
      "tasks_description": "على حسب العمل",
      "task_categories": [
        "أخرى"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "ساعه ونص"
    },
    {
      "id": 20,
      "name": "ادريس احمد صالح سليمان",
      "job_title": "عامل مخزن",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 3.0,
      "productive_hours": 5.0,
      "productivity_rate": 62.5,
      "tasks_description": "1 - تشييك الفواتير الوارده من المستودع\n2- تشييك الفواتير الصادره من المحل\n3- متابعة نواقص المحل وطلبها بفسح يومي\n4- المتابعه مع العملاء في حال وجود خطأ\n5-تحضير فواتير في حال لزم الامر عند نقص العمال\n6-متابعة العملاء الى ان تسلم البضاعه لهم بشكل يومي (*تختلف المده المستغرقه للانجاز بحسب عدد اصناف الفاتوره لتشييك*)",
      "task_categories": [
        "مشتريات",
        "محاسبية ومالية",
        "تشغيلية",
        "خدمة عملاء",
        "إدارية"
      ],
      "workload_level": "عبء منخفض",
      "break_description": "٣ ساعات"
    },
    {
      "id": 21,
      "name": "حسام خالد الشكلية",
      "job_title": "بائع ومدير فرع",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 3.0,
      "productive_hours": 5.0,
      "productivity_rate": 62.5,
      "tasks_description": "متابعه الفريق ومتابعه العملاء بالتسويق باصناف مختاره ومتابعه التحصيل ومدى التزام العميل بانتظام الدفعات والمبالغ المستحقه بالاضافه متابعه النواقص والاصناف الجديده",
      "task_categories": [
        "مشتريات",
        "خدمة عملاء",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء منخفض",
      "break_description": "فتره الراحه بين الفتره الصباحيه والفتره المسائيه تقريبا 3 ساعات تختلف حسب التوقيت"
    },
    {
      "id": 22,
      "name": "اصيل محمد عبدالله بافجيش",
      "job_title": "بايع",
      "department": "فرع الخليج الاول",
      "daily_hours": 12.0,
      "weekly_hours": 72.0,
      "break_hours": 0.0,
      "productive_hours": 12.0,
      "productivity_rate": 100.0,
      "tasks_description": "بايع،اشيك قطع،احضر قطع،مساؤل عهدة الفرع",
      "task_categories": [
        "تشغيلية"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "نعم من الساعة ١ الى ٣"
    },
    {
      "id": 23,
      "name": "صالح محمد صالح الخليفي",
      "job_title": "مشرف فتر",
      "department": "المستودعات الرئيسية",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "مشرف الفتره المسائية +طبعات فسوحات وترحيل تحويلات الفروع + استلام بضاعه",
      "task_categories": [
        "تشغيلية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "نعم"
    },
    {
      "id": 24,
      "name": "قابوس سعيد عمر حنش",
      "job_title": "بايع / مدير الفرع الاول",
      "department": "فرع الخليج الاول",
      "daily_hours": 10.0,
      "weekly_hours": 60.0,
      "break_hours": 0.0,
      "productive_hours": 10.0,
      "productivity_rate": 100.0,
      "tasks_description": "اداره الفرع طلب المشتريات ادخل فواتير\nمراجعه عروض الموردين\nاستقبال الزباين",
      "task_categories": [
        "مشتريات",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "الفطور نص ساعه صلاه الظهر\nصلاه المغرب صلاه العشاء"
    },
    {
      "id": 25,
      "name": "يونس صالح يسلم حنش",
      "job_title": "المسمى الوظيفي عامل تحميل و تنزيل / الوظيفة بائع",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "متابعة العملاء من تساعير و طلبات العروض و متابعة التحصيل",
      "task_categories": [
        "مشتريات",
        "إدارية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا"
    },
    {
      "id": 26,
      "name": "Rayees Cheriyandeerakath",
      "job_title": "Salesman, my role is to sell the produtc and convince the customers to buy the products",
      "department": "فرع الكوري الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "1)Give them pricelist\n2)Sale products to customers\n3)Send the offers and convince the customers\nTime is based with the orders. Sometimes the time is not enough, sometimes its okey",
      "task_categories": [
        "أخرى"
      ],
      "workload_level": "عبء عالي",
      "break_description": "Don't need rest time.sometimes I take 5 minutes to drink water"
    },
    {
      "id": 27,
      "name": "زهير بدوي عثمان درار سعد",
      "job_title": "مهندس تقنية معلومات",
      "department": "الادارة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "المهارات التقنية :\n1.\tتركيب وصيانة الأجهزة: تركيب الحواسيب، الطابعات، الأجهزة الطرفية، والمعدات التقنية الأخرى\n2.\tإدارة البرمجيات: تركيب البرامج والتطبيقات، تحديث الأنظمة التشغيلية، وتثبيت تحديثات الأمان\n3.\tدعم فني و حل المشكلات: الرد على استفسارات الموظفين، تشخيص الأعطال في الأجهزة أو البرمجيات، وحل المشكلات الفنية سواء عن بعد أو مباشرة\n4.\tإدارة الشبكات: مراقبة الشبكة الداخلية، ضمان استقرار الاتصال بالإنترنت، إعداد الشبكات، ومعالجة أي أعطال في الاتصالات.\n5.\tتدريب المستخدمين: تدريب الموظفين على استخدام البرامج الجديدة أو الأنظمة المحدثة، وشرح الإجراءات التقنية بطريقة بسيطة.\n6.\tمراقبة الأداء: رصد أداء الأنظمة والأجهزة، وإجراء اختبارات للتأكد من كفاءتها.\nالمهارات الشخصية:\n•\tالتواصل الفعال: شرح المشكلات التقنية بلغة بسيطة للمستخدمين غير المتخصصين.\n•\tخدمة العملاء: الصبر والتعامل الودي مع المستخدمين أثناء حل المشكلات.\n•\tإدارة الوقت والتنظيم: التعامل مع عدة طلبات دعم في وقت واحد.\n•\tالتعلم المستمر: مواكبة التقنيات الجديدة من خلال الدورات والشهادات.",
      "task_categories": [
        "مشتريات",
        "إدارية",
        "تقنية معلومات",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي",
      "break_description": "نعم\n1- وقت للصلاة\n2-وقت للتناول وجبة الغداء"
    },
    {
      "id": 28,
      "name": "خالد محمد محسن الحارثي",
      "job_title": "مسول العهده +مشتريات ملتزمات +مرجعات حكوميه +متابعة الوكيشنات",
      "department": "المستودعات الرئيسية",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "متابعة الوكيشنات يختلف الوقت ليس لها وقت محدد وتختلف المهام عن كل يوم عن الاخر",
      "task_categories": [
        "إدارية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا يوجد"
    },
    {
      "id": 29,
      "name": "عبدالهادي طالب حسين الخليفي",
      "job_title": "بائع قطع غيار نيسان جملة",
      "department": "فرع النيسان الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 11.0,
      "productive_hours": -3.0,
      "productivity_rate": -37.5,
      "tasks_description": "تسعيرة الواتساب والزبائن الحاضرين للفرع وتسعيرة التلفون الثابت والجوال - احياناً اسد الغياب لأمين الصندق - احياناً الحوالات البنكية في حال إنشغال المسؤول عنها او غيابه - المرتجعات - البيع عن طريق الواتساب الهاتف و الجوال و او الزبون الحاضر للفرع - مراقبة التساعير الخارجية سواء نقص سعر او ارتفاع سعر لمناقشتة مع مدير المشتريات - ومتابعة النواقص وإدراجها فالمبيعات الضائعه - متابعة الزبائن من حل عليه مبالغ متأخره بصوره مستمره والتواصل معه ومعرفة أسباب عدم سداده - متابعة العملاء الذين لهم فترة لم يتواصلوا ومعرفة أسباب عدم الشراء ومحاولة المساعدة والحل المشكلة - بالنسبة للوقت المستغرق غير محدد احياناً اكثر من ساعات العمل اليومية",
      "task_categories": [
        "مشتريات",
        "محاسبية ومالية",
        "تشغيلية",
        "خدمة عملاء",
        "إدارية"
      ],
      "workload_level": "عبء منخفض جداً",
      "break_description": "4 ساعات الصباح 4 ساعات المساء هذه ساعات العمل بينهم 3 ساعات فترة الظهر للإستراحة"
    },
    {
      "id": 30,
      "name": "محمد عبدالله محمد عبدالسلام",
      "job_title": "مساعد محاسبين / دعم لوجستي",
      "department": "الادارة",
      "daily_hours": 9.0,
      "weekly_hours": 51.0,
      "break_hours": 0.0,
      "productive_hours": 9.0,
      "productivity_rate": 100.0,
      "tasks_description": "1-ادخال حوالات العملاء ساعتين او اكثر متفرقه على مدار اليوم 2-تشييك سندات الصرف لجميع الفروع نصف ساعه 3- تشيك فواتير مشتريات فروع الخليج ساعه الى ساعتين\n4- أرشفة نص ساعه\n5- الدعم الوجستي لا يمكن تحديده لم تذكر الاعمال اسبوعيه و شهريه",
      "task_categories": [
        "مشتريات",
        "خدمة عملاء",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "نص ساعه للغداء"
    },
    {
      "id": 31,
      "name": "ناصر محمد علي الهمامي",
      "job_title": "امين صندوق",
      "department": "فرع الخليج الاول",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "امين صندوق",
      "task_categories": [
        "تشغيلية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا"
    },
    {
      "id": 32,
      "name": "عوض عبدالله عوض جعول",
      "job_title": "بائع",
      "department": "فرع الخليج الثاني",
      "daily_hours": 11.0,
      "weekly_hours": 66.0,
      "break_hours": 0.0,
      "productive_hours": 11.0,
      "productivity_rate": 100.0,
      "tasks_description": "بائع احيانن مساعد في التحضير واستلام عهده الفرع",
      "task_categories": [
        "تشغيلية"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "لاتوجد"
    },
    {
      "id": 33,
      "name": "صالح عبدالله مبارك السحم",
      "job_title": "مندوب مشتريات",
      "department": "فرع الخليج الاول",
      "daily_hours": 10.0,
      "weekly_hours": 60.0,
      "break_hours": 3.0,
      "productive_hours": 7.0,
      "productivity_rate": 70.0,
      "tasks_description": "فترة الصباح من الساعه ٨ إلى الساعه١٢ في الدويره \nأوصل الخليج الفرع الاول الساعه ١٢:٣٠ اطلع من المحل الساعه ١ الفترة الصباحيه\n\nالفترة المساء الدوام ٤ إلى الساعه٧",
      "task_categories": [
        "أخرى"
      ],
      "workload_level": "عبء متوسط",
      "break_description": "٣ ساعات"
    },
    {
      "id": 34,
      "name": "عبدربه يسلم عبدالله الخليفي",
      "job_title": "بائع",
      "department": "فرع الخليج الثاني",
      "daily_hours": 11.0,
      "weekly_hours": 64.0,
      "break_hours": 0.0,
      "productive_hours": 11.0,
      "productivity_rate": 100.0,
      "tasks_description": "1_ مراجعه النواقص 2_طلب تحويل بين الفروع هونداي 3_ إدخال فواتير المشتريات هونداي 4_ بائع",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "لا"
    },
    {
      "id": 35,
      "name": "عبدالله احمد بازرعة",
      "job_title": "محاسب",
      "department": "الادارة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "خدمة عملاء فروع الجملة ومراجعة دورية للبنوك",
      "task_categories": [
        "إدارية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي",
      "break_description": "فطور وغداء وصلاة"
    },
    {
      "id": 36,
      "name": "عبدربه محمد سالم الخليفي",
      "job_title": "امين مستودع ومشرف شفت",
      "department": "المستودعات الرئيسية",
      "daily_hours": 9.5,
      "weekly_hours": 57.0,
      "break_hours": 0.0,
      "productive_hours": 9.5,
      "productivity_rate": 100.0,
      "tasks_description": "1-متابعة سير العمليات من استلام وتسليم وتحضير وتغليف وشحن 2-متابعة الترتيب والتخزين وسلامة البضاعه وجرد المخزون 3-متابعة الفواتير والتقارير اليوميه\nوكل مهمه تختلف في التوقيت والوقت عن الأخرى فمثلا تحضير وجرد وتغليف وشحن ومتابعة فواتير هذه تتكرر بشكل يومي يتقسم عليها الوقت بالتساوي اما المهام الأخرى تكرر بشكل اسبوعي ونحدد وقتها على حسب حجمها",
      "task_categories": [
        "تشغيلية",
        "إدارية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "وقت الغداء والصلاه"
    },
    {
      "id": 37,
      "name": "معاذ طارق سالم إحمد الشكلية",
      "job_title": "امين مستودع",
      "department": "المستودعات الرئيسية",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "1مراقبه الجهاز طباعه الفواتير. ساعه\n2متابعه سير العمل لإنجاز المهام.ساعه\n3مراقبه ترتيب المخزون.ساعه\n4مراقبه العماله والاطلاع ع الاجتهاد في العمل ساعه 5تفكير في تطوير سلاسل العمل ساعه 6التواصل مع الفرع الكوري بشأن التعويضات والتوالف ساعه 7ترتيب النظافه المستودع ساعه 8 الحفاظ ع ممتلاكات الشركه ساعه",
      "task_categories": [
        "تشغيلية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "وقت اداه الصلاه ووقت الأكل"
    },
    {
      "id": 38,
      "name": "عبدالرحيم غالب",
      "job_title": "محاسب مالي",
      "department": "الادارة",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "المهام اليوميه إقفال صناديق الفروع وتابي والجاري علي حسب المشكله من ١٠دقايق الي ساعه وقد تستغرق اكثر في حال طلب تعميد من اداراة عليا المراجعه للقيود اليوميه من بداية العام الي تاريخ ما قبل الجرد من أجل إقفال الحسابات الختامية ورفع تقرير اكثر ملائمة تستغرق اكبر وقت\nمتابعة الجرودات الدوريه ملاحظه علي سبيل المثال لا الحصر\nالمهام الجسديه سهل قياس الوقت فيها لكن المهام الفكريه تعتمد علي التغذيه العكسية وسرعة تفاهم الطرف الآخر ويصعب فيها قياس الوقت مثلا مشكله في معلقات فواتير مع مورد الخليج الاول والثاني تطلب مني إنجازها وحل اشكاليتها ثلاث اشهر بالتواصل مع جميع الأطراف المهام الاسبوعيه عمل عكوسات مع الموردين ومتابعه ايداع البنك وتقيدها المهام الشهريه رفع بمستحقات الموردين تقيد دفعاتهم وايضا ارسال لهم الايصالات تاخذ وقت كبير بحسب ارسال الحوالات ومتابعة الموردين\nاقفالات فرع جده الكوري والقطاعي سابقا باختصار المهام الموكله لي من الاداره الماليه وبحسب اتفاق فريق العمل بحسب الحاجه والمتطلبات للمشاكل والمهام التي تواجه الاداره يتم ترتيب المهام\nوبما ان الان هناك تطوير نتمني من القايمين علي التطويرلاعداد الهرم الوظيفي للمهام الادارات وتحديد الوقت المستهدف لإنجاز المهام والانحراف عن الانجاز لتكون هناك رواء مستقبليه واضحه للانجاز",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "إدارية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "نعم\nالصلاه من ١٠ الي ٢٠دقيقه\nالغداء والفطور من ٥ الي ١٥ دقيقه"
    },
    {
      "id": 39,
      "name": "سعيد حسين سعيد حسين السليماني",
      "job_title": "مدير مستودع",
      "department": "فرع جدة",
      "daily_hours": 10.0,
      "weekly_hours": 60.0,
      "break_hours": 0.25,
      "productive_hours": 9.75,
      "productivity_rate": 97.5,
      "tasks_description": "1- طباعه الفواتير مباشره . 2 - استلام التحويلات الوارده والبضاعة الخارجيه، وإرسال التحويلات الصادره .\n3 تحضير وتشييك الفواتير و التحويلات . 4-تشييك القطع القابله للكسر بشكل عام .\n5 - ارشاد الموظفين بالخطوات الصحيحه في العمل بشكل عام .\n6- ارشفت الفواتير وسندات وغيرها .\n7- الجرد الدوري للمخزون 8- المرتجعات",
      "task_categories": [
        "تشغيلية",
        "محاسبية ومالية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "نعم وقت الفطور ربع ساعه وقت الغداء مابين 15 إلى 20 دقيقه واوقات الصلاه من ربع ساعة"
    },
    {
      "id": 40,
      "name": "صالح احمد سالم كرش",
      "job_title": "مدير مشتريات النيسان",
      "department": "فرع النيسان الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "1- متابعه النواقص ورفعها مده الدراسه ع حسب ايام رفع النواقص\n2- تواصل فريق المبيعات شبه يومي وهذا يأخذ وقت من ساعات العمل اليومي\n3- دراسه الطلب بعد رد المورد ع حسب الملف يبدا من ساعات وينتهي باايام وهذا هو اكثر وقت يستغرق من عملي اليومي\n4- الدخول ع الكتلوج ورفع ارقام جديده وهذا يستغرف وقت طويل جدا 5- تحويل لفرع جده ودراسته قبل التعميد\n6- تسعيره فاتوره المشتريات قبل الترحيل وارسالها لفريق المبيعات وفروع الخليج\n7- بعد ادخال المشتريات ووجد فيها توالف او نواقص او زوايد يتم رفع المشاكل مع المورد وتسجيلهاعندي في ملف خاص بذلك\n8- متابعه اسعار السوق لبعض الارقام الاكثر مشيآ والارقام الجديده\n9- استلام مشتريات السوق ومراجعتها كعميل واجمالي ووضعها في ملف المشتريات 10- بعض المهام لعلها لاتحضرني حاليا\n11 - كل ماذكر اعلاه يتم ترتيبه وعمل الاهم ثم الاهم …",
      "task_categories": [
        "مشتريات",
        "تشغيلية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "1- وقت الصلاه \n2 - وقت الغداء من 10 دقايق الى 15 دقيقه"
    },
    {
      "id": 41,
      "name": "سالم صالح باسليمان",
      "job_title": "بائع قطع غيار جديدة",
      "department": "فرع النيسان الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.25,
      "productive_hours": 7.75,
      "productivity_rate": 96.88,
      "tasks_description": "الحضور مبكراً والبدء بتسجيل تحويل من المستودع للمحل بناءً عن نواقص المحل اليومية يستغرق حوالي ساعة\nوبعد الفطور يتم تسجيل طلبات العملاء المرسله عبر الواتساب ان وجدت تستغرق وقت على حجم الطلب\nيتم استقبال المناديب والتسعير لهم لا استطيع تحديد الوقت\nعمل مرتجعات المبيعات كل مرتجع يستغرق حوالي 5 دقايق او اقل من ذلك وليس في وقت محدد\nيتم التواصل مع العملاء لتسجيل نواقصهم عبر الاتصال او يقومو بارسالها عبر الواتس واسعرها لهم ومتابعتهم\nتنويه!! يوجد لدي الكثير من الفراغ لعدم تكليفي بأي مهام اخرى ولاتوجد لدي قاعدة كبيره من العملاء",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء متوسط",
      "break_description": "وقت الفطور 15دقيقة \nصلاة المغرب على حسب اذا للمسجد على حسب اقامة وانتهاء الصلاة ربع ساعه او مافوق اما اذا بالمحل مابين الـ10/15 دقيقه"
    },
    {
      "id": 42,
      "name": "أحمد صالح سالم باسليمان",
      "job_title": "بائع قطع غيار",
      "department": "فرع الخليج الثاني",
      "daily_hours": 11.0,
      "weekly_hours": 66.0,
      "break_hours": 0.17,
      "productive_hours": 10.83,
      "productivity_rate": 98.45,
      "tasks_description": "الاهتمام الاول استقبال العملاء وإتمام عمليات البيع معهم\n\nتسجيل النواقص في قطع النسيان عند قرب نفاذها من المخزن وأشعار مسؤل المشتريات بها لايوجد وقت محدد\n\nتم تكليفي مؤخرا بتسجيل مشتريات الزبائن عن طريق تابي\nبخصوص عمليات تابي فهي تستغرق من 5 إلى 10 دقائق لكل زبون\n\nباقي المهام في البيع لا استطيع تحديد الوقت المستغرق لكل مهمه لسبب اختلافها البعض منها يتم إنجازه في 10 دقائق والبعض قد تستغرق نصف ساعة ل الطلبات الكبيره لبعض الزبائن",
      "task_categories": [
        "مشتريات",
        "تشغيلية",
        "خدمة عملاء"
      ],
      "workload_level": "عبء عالي جداً",
      "break_description": "وقت الفطور 10 دقائق\nوقت صلاة الظهر 15 دقيقه\nوقت صلاة المغرب 15 دقيقه\nوقت صلاة العشاء 15 دقيقه"
    },
    {
      "id": 43,
      "name": "نادر حسين علي باحليس",
      "job_title": "منفذ التسليم",
      "department": "فرع النيسان الرياض",
      "daily_hours": 8.0,
      "weekly_hours": 48.0,
      "break_hours": 0.0,
      "productive_hours": 8.0,
      "productivity_rate": 100.0,
      "tasks_description": "استلام البضائع وتشيكها تسليم البضائع ادخال المواقع",
      "task_categories": [
        "تشغيلية"
      ],
      "workload_level": "عبء عالي",
      "break_description": "لا توجد"
    }
  ]
};

const COLORS = ['#2563eb', '#7c3aed', '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#0891b2', '#4f46e5'];

// شعار الشركة الجديد (منزوع الخلفية)
const COMPANY_LOGO = "data:image/webp;base64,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";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // تجهيز البيانات للرسوم البيانية
  const deptChartData = useMemo(() => {
    return Object.entries(analysisData.department_analysis.employee_count).map(([dept, count]) => ({
      name: dept,
      employees: count,
      avgHours: analysisData.department_analysis.daily_hours[dept],
      productivity: analysisData.department_analysis.productivity_rate[dept]
    }));
  }, []);

  const taskCategoryData = useMemo(() => {
    return Object.entries(analysisData.distributions.task_categories)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, []);

  const workloadData = useMemo(() => {
    return Object.entries(analysisData.distributions.workload_levels).map(([name, value]) => ({
      name,
      value
    }));
  }, []);

  const filteredEmployees = useMemo(() => {
    if (selectedDepartment === 'all') return analysisData.employees;
    return analysisData.employees.filter(emp => emp.department === selectedDepartment);
  }, [selectedDepartment]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" dir="rtl">
      {/* Header احترافي وبارز */}
      <header className="bg-gradient-to-l from-blue-600 via-indigo-700 to-purple-700 shadow-2xl border-b-4 border-amber-400">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="bg-white rounded-2xl p-4 shadow-xl transform hover:scale-105 transition-all">
                <img 
                  src={COMPANY_LOGO} 
                  alt="شركة الخليفي للتجارة" 
                  className="h-20 w-auto object-contain"
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg" style={{fontFamily: 'Cairo, sans-serif'}}>
                  لوحة تحكم تحليل المهام اليومية
                </h1>
                <p className="text-blue-100 text-lg">تحليل شامل لاستبيان توزيع المهام وعبء العمل - شركة الخليفي للتجارة</p>
              </div>
            </div>
            <div className="text-left bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-white/20">
              <p className="text-blue-100 text-sm mb-1">تاريخ التقرير</p>
              <p className="text-2xl font-bold text-white">27 ديسمبر 2025</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-lg sticky top-0 z-40 border-b-2 border-indigo-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: '🏠 نظرة عامة', icon: '📈' },
              { id: 'employees', label: '👥 ملفات الموظفين', icon: '📋' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-5 font-bold text-base transition-all border-b-4 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'border-transparent text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
                style={{fontFamily: 'Cairo, sans-serif'}}
              >
                <span className="ml-3 text-2xl">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold opacity-90">إجمالي الموظفين</h3>
                  <span className="text-4xl">👥</span>
                </div>
                <p className="text-5xl font-bold mb-1">{analysisData.summary.total_employees}</p>
                <p className="text-xs opacity-80">موظف مشارك</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold opacity-90">متوسط ساعات العمل</h3>
                  <span className="text-4xl">⏰</span>
                </div>
                <p className="text-5xl font-bold mb-1">{analysisData.summary.avg_daily_hours.toFixed(1)}</p>
                <p className="text-xs opacity-80">ساعة يومياً</p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold opacity-90">الوقت المنتج</h3>
                  <span className="text-4xl">✅</span>
                </div>
                <p className="text-5xl font-bold mb-1">{analysisData.summary.avg_productive_hours.toFixed(1)}</p>
                <p className="text-xs opacity-80">ساعة منتجة يومياً</p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold opacity-90">معدل الإنتاجية</h3>
                  <span className="text-4xl">📊</span>
                </div>
                <p className="text-5xl font-bold mb-1">{analysisData.summary.avg_productivity_rate.toFixed(1)}%</p>
                <p className="text-xs opacity-80">من وقت الدوام</p>
              </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Department Distribution */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold mb-6 text-gray-800" style={{fontFamily: 'Cairo, sans-serif'}}>
                  📊 توزيع الموظفين حسب القسم
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={deptChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{fontSize: 11}} angle={-15} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip
                      contentStyle={{ fontFamily: 'Cairo, sans-serif', borderRadius: '8px' }}
                      formatter={(value) => `${value} موظف`}
                    />
                    <Bar dataKey="employees" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Task Categories */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold mb-6 text-gray-800" style={{fontFamily: 'Cairo, sans-serif'}}>
                  🎯 أنواع المهام الأكثر تكراراً
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={taskCategoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {taskCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontFamily: 'Cairo, sans-serif', borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Workload Distribution */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold mb-6 text-gray-800" style={{fontFamily: 'Cairo, sans-serif'}}>
                  ⚖️ توزيع عبء العمل
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={workloadData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={120} tick={{fontSize: 12}} />
                    <Tooltip contentStyle={{ fontFamily: 'Cairo, sans-serif', borderRadius: '8px' }} />
                    <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Department Productivity */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold mb-6 text-gray-800" style={{fontFamily: 'Cairo, sans-serif'}}>
                  📈 معدل الإنتاجية حسب القسم
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={deptChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{fontSize: 11}} angle={-15} textAnchor="end" height={80} />
                    <YAxis domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ fontFamily: 'Cairo, sans-serif', borderRadius: '8px' }}
                      formatter={(value) => `${value.toFixed(1)}%`}
                    />
                    <Line type="monotone" dataKey="productivity" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Employees */}
        {activeTab === 'employees' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Department Filter */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <label className="block text-sm font-bold text-gray-700 mb-3" style={{fontFamily: 'Cairo, sans-serif'}}>
                🔍 فلترة حسب القسم:
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full md:w-auto px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold"
                style={{fontFamily: 'Cairo, sans-serif'}}
              >
                <option value="all">جميع الأقسام ({analysisData.employees.length})</option>
                {Object.entries(analysisData.distributions.departments).map(([dept, count]) => (
                  <option key={dept} value={dept}>{dept} ({count})</option>
                ))}
              </select>
            </div>

            {/* Employee Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEmployees.map((employee) => (
                <div
                  key={employee.id}
                  onClick={() => setSelectedEmployee(employee)}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 cursor-pointer transform hover:scale-105 transition-all border-2 border-transparent hover:border-indigo-400"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1" style={{fontFamily: 'Cairo, sans-serif'}}>
                        {employee.name}
                      </h3>
                      <p className="text-sm text-indigo-600 font-semibold">{employee.job_title}</p>
                      <p className="text-xs text-gray-500 mt-1">📍 {employee.department}</p>
                    </div>
                    <span className="text-3xl">👤</span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">ساعات العمل:</span>
                      <span className="font-bold text-gray-800">{employee.daily_hours} ساعة</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">الوقت المنتج:</span>
                      <span className="font-bold text-green-600">{employee.productive_hours} ساعة</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">الإنتاجية:</span>
                      <span className={`font-bold ${employee.productivity_rate >= 90 ? 'text-green-600' : employee.productivity_rate >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {employee.productivity_rate.toFixed(1)}%
                      </span>
                    </div>
                    <div className="pt-3 border-t border-gray-200">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        employee.workload_level === 'عبء عالي جداً' ? 'bg-red-100 text-red-700' :
                        employee.workload_level === 'عبء عالي' ? 'bg-orange-100 text-orange-700' :
                        employee.workload_level === 'عبء متوسط' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {employee.workload_level}
                      </span>
                    </div>
                  </div>

                  <button className="mt-4 w-full bg-gradient-to-l from-indigo-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all">
                    عرض الملف الكامل ←
                  </button>
                </div>
              ))}
            </div>

            {/* Employee Detail Modal */}
            {selectedEmployee && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedEmployee(null)}>
                <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="sticky top-0 bg-gradient-to-l from-indigo-600 to-blue-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-2xl font-bold mb-2" style={{fontFamily: 'Cairo, sans-serif'}}>
                          {selectedEmployee.name}
                        </h2>
                        <p className="text-blue-100">{selectedEmployee.job_title}</p>
                        <p className="text-sm text-blue-200 mt-1">📍 {selectedEmployee.department}</p>
                      </div>
                      <button
                        onClick={() => setSelectedEmployee(null)}
                        className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Employee Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-blue-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-600 mb-1">ساعات يومية</p>
                        <p className="text-2xl font-bold text-blue-600">{selectedEmployee.daily_hours}</p>
                      </div>
                      <div className="bg-purple-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-600 mb-1">ساعات أسبوعية</p>
                        <p className="text-2xl font-bold text-purple-600">{selectedEmployee.weekly_hours}</p>
                      </div>
                      <div className="bg-green-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-600 mb-1">وقت منتج</p>
                        <p className="text-2xl font-bold text-green-600">{selectedEmployee.productive_hours}</p>
                      </div>
                      <div className="bg-orange-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-600 mb-1">وقت راحة</p>
                        <p className="text-2xl font-bold text-orange-600">{selectedEmployee.break_hours}</p>
                      </div>
                    </div>

                    {/* Task Categories */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="font-bold text-gray-800 mb-3" style={{fontFamily: 'Cairo, sans-serif'}}>
                        🎯 تصنيف المهام:
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedEmployee.task_categories.map((category, idx) => (
                          <span key={idx} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tasks Description */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="font-bold text-gray-800 mb-3" style={{fontFamily: 'Cairo, sans-serif'}}>
                        📋 وصف المهام اليومية:
                      </h3>
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line" style={{fontFamily: 'Cairo, sans-serif'}}>
                        {selectedEmployee.tasks_description}
                      </p>
                    </div>

                    {/* Break Time */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="font-bold text-gray-800 mb-3" style={{fontFamily: 'Cairo, sans-serif'}}>
                        ☕ أوقات الراحة:
                      </h3>
                      <p className="text-gray-700 leading-relaxed" style={{fontFamily: 'Cairo, sans-serif'}}>
                        {selectedEmployee.break_description || 'لا توجد معلومات'}
                      </p>
                    </div>

                    {/* Productivity Chart */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="font-bold text-gray-800 mb-4" style={{fontFamily: 'Cairo, sans-serif'}}>
                        📊 توزيع الوقت:
                      </h3>
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'وقت منتج', value: selectedEmployee.productive_hours },
                              { name: 'وقت راحة', value: selectedEmployee.break_hours }
                            ]}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value, percent }) => `${name}: ${value.toFixed(1)}س (${(percent * 100).toFixed(0)}%)`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            <Cell fill="#10b981" />
                            <Cell fill="#f59e0b" />
                          </Pie>
                          <Tooltip contentStyle={{ fontFamily: 'Cairo, sans-serif', borderRadius: '8px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Analysis Notes */}
                    <div className="bg-blue-50 border-r-4 border-blue-500 rounded-xl p-4">
                      <h3 className="font-bold text-blue-800 mb-3" style={{fontFamily: 'Cairo, sans-serif'}}>
                        💡 ملاحظات تحليلية:
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-700" style={{fontFamily: 'Cairo, sans-serif'}}>
                        <li className="flex items-start gap-2">
                          <span>•</span>
                          <span>
                            <strong>عبء العمل:</strong> {selectedEmployee.workload_level}
                            {selectedEmployee.workload_level === 'عبء عالي جداً' && ' - يوصى بإعادة توزيع بعض المهام'}
                            {selectedEmployee.workload_level === 'عبء منخفض' && ' - يمكن إضافة مهام جديدة'}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span>•</span>
                          <span>
                            <strong>معدل الإنتاجية:</strong> {selectedEmployee.productivity_rate.toFixed(1)}%
                            {selectedEmployee.productivity_rate >= 90 ? ' - ممتاز' : selectedEmployee.productivity_rate >= 70 ? ' - جيد' : ' - يحتاج تحسين'}
                          </span>
                        </li>
                        {selectedEmployee.productive_hours > 10 && (
                          <li className="flex items-start gap-2">
                            <span>⚠️</span>
                            <span className="text-red-600 font-semibold">
                              الوقت المنتج أكثر من 10 ساعات - خطر الإرهاق والإجهاد
                            </span>
                          </li>
                        )}
                        {selectedEmployee.break_hours < 0.5 && (
                          <li className="flex items-start gap-2">
                            <span>⚠️</span>
                            <span className="text-orange-600 font-semibold">
                              وقت الراحة قليل جداً - يوصى بتخصيص وقت راحة كافٍ
                            </span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-l from-gray-800 via-gray-900 to-black text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white rounded-lg p-2">
                <img 
                  src={COMPANY_LOGO} 
                  alt="شركة الخليفي للتجارة" 
                  className="h-12 object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold" style={{fontFamily: 'Cairo, sans-serif'}}>
                  شركة الخليفي للتجارة
                </p>
                <p className="text-sm text-gray-400">© 2025 جميع الحقوق محفوظة</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">تم إنشاء هذا التقرير بواسطة Claude AI</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;