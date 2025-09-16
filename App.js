import React, { useState } from 'react';
import { PlusCircle, Edit3, Trash2, BookOpen, Calendar, User } from 'lucide-react';

const SimpleBlog = () => {
  const [articles, setArticles] = useState([
    {
      id: 1,
      title: 'مرحباً بك في مدونتنا',
      content: 'هذا المقال الأول في مدونتنا البسيطة. يمكنك إضافة مقالات جديدة وحذف أو تعديل المقالات الموجودة.',
      author: 'المحرر الرئيسي',
      date: '2025-01-15',
      category: 'عام'
    },
    {
      id: 2,
      title: 'كيفية استخدام React',
      content: 'React هي مكتبة JavaScript قوية لبناء واجهات المستخدم التفاعلية. في هذا المقال سنتعلم الأساسيات.',
      author: 'أحمد محمد',
      date: '2025-01-10',
      category: 'تقنية'
    }
  ]);
  
  const [currentView, setCurrentView] = useState('list'); // list, add, edit
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: ''
  });

  // إضافة مقال جديد
  const handleAddArticle = (e) => {
    e.preventDefault();
    const newArticle = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString().split('T')[0]
    };
    setArticles([newArticle, ...articles]);
    setFormData({ title: '', content: '', author: '', category: '' });
    setCurrentView('list');
  };

  // تحديث مقال
  const handleUpdateArticle = (e) => {
    e.preventDefault();
    setArticles(articles.map(article => 
      article.id === editingArticle.id 
        ? { ...editingArticle, ...formData }
        : article
    ));
    setEditingArticle(null);
    setFormData({ title: '', content: '', author: '', category: '' });
    setCurrentView('list');
  };

  // حذف مقال
  const handleDeleteArticle = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المقال؟')) {
      setArticles(articles.filter(article => article.id !== id));
    }
  };

  // بدء تعديل مقال
  const startEditing = (article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      author: article.author,
      category: article.category
    });
    setCurrentView('edit');
  };

  // إلغاء العملية
  const handleCancel = () => {
    setCurrentView('list');
    setEditingArticle(null);
    setFormData({ title: '', content: '', author: '', category: '' });
  };

  // نموذج إضافة/تعديل المقال
  const ArticleForm = ({ isEditing = false }) => (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        {isEditing ? 'تعديل المقال' : 'إضافة مقال جديد'}
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">عنوان المقال</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="أدخل عنوان المقال..."
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم الكاتب</label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="أدخل اسم الكاتب..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">التصنيف</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">اختر التصنيف</option>
              <option value="تقنية">تقنية</option>
              <option value="عام">عام</option>
              <option value="رياضة">رياضة</option>
              <option value="ثقافة">ثقافة</option>
              <option value="أخبار">أخبار</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">محتوى المقال</label>
          <textarea
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="أدخل محتوى المقال هنا..."
            rows="8"
            required
          />
        </div>

        <div className="flex gap-4 justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="button"
            onClick={isEditing ? handleUpdateArticle : handleAddArticle}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isEditing ? 'حفظ التعديلات' : 'نشر المقال'}
          </button>
        </div>
      </div>
    </div>
  );

  // عرض قائمة المقالات
  const ArticleList = () => (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <BookOpen className="text-blue-600" size={32} />
            <h1 className="text-4xl font-bold text-gray-800">مدونة بسيطة</h1>
          </div>
          <button
            onClick={() => setCurrentView('add')}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusCircle size={20} />
            إضافة مقال جديد
          </button>
        </div>
      </div>

      {/* إحصائيات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">إجمالي المقالات</p>
              <p className="text-3xl font-bold text-blue-600">{articles.length}</p>
            </div>
            <BookOpen className="text-blue-600" size={32} />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">التصنيفات</p>
              <p className="text-3xl font-bold text-green-600">
                {new Set(articles.map(a => a.category)).size}
              </p>
            </div>
            <Edit3 className="text-green-600" size={32} />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">الكتّاب</p>
              <p className="text-3xl font-bold text-purple-600">
                {new Set(articles.map(a => a.author)).size}
              </p>
            </div>
            <User className="text-purple-600" size={32} />
          </div>
        </div>
      </div>

      {/* المقالات */}
      {articles.length === 0 ? (
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <BookOpen className="mx-auto text-gray-400 mb-4" size={64} />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">لا توجد مقالات بعد</h3>
          <p className="text-gray-500">ابدأ بإضافة مقالك الأول!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {articles.map(article => (
            <div key={article.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {article.category}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEditing(article)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="تعديل"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteArticle(article.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="حذف"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-gray-800 mb-3 leading-tight">
                  {article.title}
                </h2>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {article.content.substring(0, 150)}
                  {article.content.length > 150 && '...'}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{new Date(article.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      {currentView === 'list' && <ArticleList />}
      {currentView === 'add' && <ArticleForm />}
      {currentView === 'edit' && <ArticleForm isEditing={true} />}
    </div>
  );
};

export default SimpleBlog;