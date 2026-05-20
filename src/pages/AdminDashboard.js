import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import { toast } from 'sonner';
import { 
  BookOpen, 
  Library, 
  FileText, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  X,
  BarChart3
} from 'lucide-react';
import AnalyticsDashboard from '@/pages/AnalyticsDashboard';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminDashboard = () => {
  const { logout, username } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-noise" data-testid="admin-dashboard">
      <nav className="glass-nav border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <img 
                  src="https://customer-assets.emergentagent.com/job_cd20b0a7-03cf-49ec-b8ac-7afcc80b8512/artifacts/j8jse3wa_image.png" 
                  alt="Atlas Lore" 
                  className="h-10 w-auto"
                />
              </Link>
              
              <div className="flex items-center space-x-4">
                <Link 
                  to="/admin/books" 
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive('/admin/books') ? 'bg-[#98FF98] text-[#050505]' : 'text-[#F5F5F0] hover:bg-[#1A1A1A]'
                  }`}
                  data-testid="admin-nav-books"
                >
                  <BookOpen size={18} />
                  <span>Books</span>
                </Link>
                
                <Link 
                  to="/admin/genres" 
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive('/admin/genres') ? 'bg-[#98FF98] text-[#050505]' : 'text-[#F5F5F0] hover:bg-[#1A1A1A]'
                  }`}
                  data-testid="admin-nav-genres"
                >
                  <Library size={18} />
                  <span>Genres</span>
                </Link>
                
                <Link 
                  to="/admin/content" 
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive('/admin/content') ? 'bg-[#98FF98] text-[#050505]' : 'text-[#F5F5F0] hover:bg-[#1A1A1A]'
                  }`}
                  data-testid="admin-nav-content"
                >
                  <FileText size={18} />
                  <span>Content</span>
                </Link>
                
                <Link 
                  to="/admin/analytics" 
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive('/admin/analytics') ? 'bg-[#98FF98] text-[#050505]' : 'text-[#F5F5F0] hover:bg-[#1A1A1A]'
                  }`}
                  data-testid="admin-nav-analytics"
                >
                  <BarChart3 size={18} />
                  <span>Analytics</span>
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-[#A1A1AA]">Hello, {username}</span>
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-[#FF7F50] hover:bg-[#1A1A1A] transition-colors"
                data-testid="logout-btn"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Routes>
          <Route index element={<AnalyticsDashboard />} />
          <Route path="dashboard" element={<AnalyticsDashboard />} />
          <Route path="analytics" element={<AnalyticsDashboard />} />
          <Route path="books" element={<BooksManager />} />
          <Route path="genres" element={<GenresManager />} />
          <Route path="content" element={<ContentManager />} />
        </Routes>
      </div>
    </div>
  );
};

// Books Manager Component
const BooksManager = () => {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    cover_image: '',
    genre_id: '',
    description: '',
    publication_date: '',
    isbn: '',
    price: '',
    purchase_link: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('atlas_token');
      const [booksRes, genresRes] = await Promise.all([
        axios.get(`${API_URL}/books`, { params: { limit: 100 } }),
        axios.get(`${API_URL}/genres`, { params: { limit: 100 } })
      ]);
      setBooks(booksRes.data.data || booksRes.data);
      setGenres(genresRes.data.data || genresRes.data);
    } catch (error) {
      console.error('Error fetching books/genres:', error);
      toast.error('Error fetching data: ' + (error.response?.data?.detail || error.message));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('atlas_token');
    
    try {
      if (editingBook) {
        await axios.put(`${API_URL}/books/${editingBook.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Book updated successfully');
      } else {
        await axios.post(`${API_URL}/books`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Book created successfully');
      }
      
      resetForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error saving book');
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      cover_image: book.cover_image,
      genre_id: book.genre_id,
      description: book.description,
      publication_date: book.publication_date,
      isbn: book.isbn,
      price: book.price,
      purchase_link: book.purchase_link
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;
    
    const token = localStorage.getItem('atlas_token');
    try {
      await axios.delete(`${API_URL}/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Book deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Error deleting book');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      cover_image: '',
      genre_id: '',
      description: '',
      publication_date: '',
      isbn: '',
      price: '',
      purchase_link: ''
    });
    setEditingBook(null);
    setShowForm(false);
  };

  return (
    <div data-testid="books-manager">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-4xl font-bold">Manage Books</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-mint px-6 py-3 rounded-lg inline-flex items-center space-x-2"
          data-testid="add-book-btn"
        >
          <Plus size={18} />
          <span>Add New Book</span>
        </button>
      </div>

      {showForm && (
        <div className="surface p-8 rounded-lg border border-[#333333] mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl font-semibold">
              {editingBook ? 'Edit Book' : 'Add New Book'}
            </h2>
            <button onClick={resetForm} className="text-[#A1A1AA] hover:text-[#F5F5F0]">
              <X size={24} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  required
                  data-testid="book-title-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Author *</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  required
                  data-testid="book-author-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Genre *</label>
                <select
                  value={formData.genre_id}
                  onChange={(e) => setFormData({...formData, genre_id: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  required
                  data-testid="book-genre-select"
                >
                  <option value="">Select genre</option>
                  {genres.map(genre => (
                    <option key={genre.id} value={genre.id}>{genre.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Cover Image URL *</label>
                <input
                  type="url"
                  value={formData.cover_image}
                  onChange={(e) => setFormData({...formData, cover_image: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  required
                  data-testid="book-cover-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Publication Date *</label>
                <input
                  type="text"
                  value={formData.publication_date}
                  onChange={(e) => setFormData({...formData, publication_date: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  placeholder="2024"
                  required
                  data-testid="book-date-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">ISBN *</label>
                <input
                  type="text"
                  value={formData.isbn}
                  onChange={(e) => setFormData({...formData, isbn: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  placeholder="978-0-123456-78-9"
                  required
                  data-testid="book-isbn-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Price *</label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  placeholder="$24.99"
                  required
                  data-testid="book-price-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Purchase Link *</label>
                <input
                  type="url"
                  value={formData.purchase_link}
                  onChange={(e) => setFormData({...formData, purchase_link: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg"
                  placeholder="https://..."
                  required
                  data-testid="book-link-input"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 rounded-lg h-32"
                required
                data-testid="book-description-input"
              />
            </div>
            
            <div className="flex space-x-4">
              <button 
                type="submit"
                className="btn-mint px-6 py-3 rounded-lg inline-flex items-center space-x-2"
                data-testid="save-book-btn"
              >
                <Save size={18} />
                <span>{editingBook ? 'Update Book' : 'Create Book'}</span>
              </button>
              <button 
                type="button"
                onClick={resetForm}
                className="btn-outline px-6 py-3 rounded-lg"
                data-testid="cancel-book-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {books.map(book => (
          <div key={book.id} className="surface p-6 rounded-lg border border-[#333333] flex items-center justify-between" data-testid={`book-item-${book.id}`}>
            <div className="flex items-center space-x-6">
              <img src={book.cover_image} alt={book.title} className="w-20 h-28 object-cover rounded" />
              <div>
                <h3 className="font-heading text-xl font-semibold mb-1">{book.title}</h3>
                <p className="text-[#A1A1AA] text-sm mb-1">{book.author}</p>
                <p className="text-[#98FF98] text-xs font-mono">{book.isbn}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => handleEdit(book)}
                className="p-2 hover:bg-[#1A1A1A] rounded-lg transition-colors text-[#98FF98]"
                data-testid={`edit-book-${book.id}`}
              >
                <Edit size={18} />
              </button>
              <button 
                onClick={() => handleDelete(book.id)}
                className="p-2 hover:bg-[#1A1A1A] rounded-lg transition-colors text-[#FF7F50]"
                data-testid={`delete-book-${book.id}`}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Genres Manager Component
const GenresManager = () => {
  const [genres, setGenres] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGenre, setEditingGenre] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    slug: ''
  });

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchGenres = async () => {
    try {
      const response = await axios.get(`${API_URL}/genres`, { params: { limit: 100 } });
      setGenres(response.data.data || response.data);
    } catch (error) {
      console.error('Error fetching genres:', error);
      toast.error('Error fetching genres: ' + (error.response?.data?.detail || error.message));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('atlas_token');
    
    try {
      if (editingGenre) {
        await axios.put(`${API_URL}/genres/${editingGenre.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Genre updated successfully');
      } else {
        await axios.post(`${API_URL}/genres`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Genre created successfully');
      }
      
      resetForm();
      fetchGenres();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error saving genre');
    }
  };

  const handleEdit = (genre) => {
    setEditingGenre(genre);
    setFormData({
      name: genre.name,
      description: genre.description,
      slug: genre.slug
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure? This will affect all books in this genre.')) return;
    
    const token = localStorage.getItem('atlas_token');
    try {
      await axios.delete(`${API_URL}/genres/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Genre deleted successfully');
      fetchGenres();
    } catch (error) {
      toast.error('Error deleting genre');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', slug: '' });
    setEditingGenre(null);
    setShowForm(false);
  };

  return (
    <div data-testid="genres-manager">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-4xl font-bold">Manage Genres</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-mint px-6 py-3 rounded-lg inline-flex items-center space-x-2"
          data-testid="add-genre-btn"
        >
          <Plus size={18} />
          <span>Add New Genre</span>
        </button>
      </div>

      {showForm && (
        <div className="surface p-8 rounded-lg border border-[#333333] mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl font-semibold">
              {editingGenre ? 'Edit Genre' : 'Add New Genre'}
            </h2>
            <button onClick={resetForm} className="text-[#A1A1AA] hover:text-[#F5F5F0]">
              <X size={24} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-lg"
                required
                data-testid="genre-name-input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Slug * (URL-friendly, e.g., literary-fiction)</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({...formData, slug: e.target.value})}
                className="w-full px-4 py-3 rounded-lg"
                placeholder="literary-fiction"
                required
                data-testid="genre-slug-input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 rounded-lg h-24"
                required
                data-testid="genre-description-input"
              />
            </div>
            
            <div className="flex space-x-4">
              <button 
                type="submit"
                className="btn-mint px-6 py-3 rounded-lg inline-flex items-center space-x-2"
                data-testid="save-genre-btn"
              >
                <Save size={18} />
                <span>{editingGenre ? 'Update Genre' : 'Create Genre'}</span>
              </button>
              <button 
                type="button"
                onClick={resetForm}
                className="btn-outline px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {genres.map(genre => (
          <div key={genre.id} className="surface p-6 rounded-lg border border-[#333333]" data-testid={`genre-item-${genre.id}`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-heading text-2xl font-semibold mb-2">{genre.name}</h3>
                <p className="text-[#A1A1AA] text-sm mb-2">{genre.description}</p>
                <p className="text-[#98FF98] text-xs font-mono">/{genre.slug}</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => handleEdit(genre)}
                  className="p-2 hover:bg-[#1A1A1A] rounded-lg transition-colors text-[#98FF98]"
                  data-testid={`edit-genre-${genre.id}`}
                >
                  <Edit size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(genre.id)}
                  className="p-2 hover:bg-[#1A1A1A] rounded-lg transition-colors text-[#FF7F50]"
                  data-testid={`delete-genre-${genre.id}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Content Manager Component
const ContentManager = () => {
  const [sections, setSections] = useState([]);
  const [editingSection, setEditingSection] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    fetchSections();
  }, []);

  const fetchSections = async () => {
    try {
      const response = await axios.get(`${API_URL}/content`);
      setSections(response.data);
    } catch (error) {
      console.error('Error fetching content sections:', error);
      toast.error('Error fetching content sections: ' + (error.response?.data?.detail || error.message));
    }
  };

  const handleEdit = (section) => {
    setEditingSection(section);
    setFormData({ title: section.title, content: section.content });
  };

  const handleSave = async () => {
    const token = localStorage.getItem('atlas_token');
    
    try {
      await axios.put(`${API_URL}/content/${editingSection.section_key}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Content updated successfully');
      setEditingSection(null);
      fetchSections();
    } catch (error) {
      toast.error('Error updating content');
    }
  };

  return (
    <div data-testid="content-manager">
      <h1 className="font-heading text-4xl font-bold mb-8">Manage Content</h1>
      
      <div className="space-y-6">
        {sections.map(section => (
          <div key={section.id} className="surface p-6 rounded-lg border border-[#333333]" data-testid={`content-section-${section.section_key}`}>
            {editingSection?.id === section.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg"
                    data-testid={`content-title-input-${section.section_key}`}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg h-64 font-mono text-sm"
                    data-testid={`content-text-input-${section.section_key}`}
                  />
                </div>
                
                <div className="flex space-x-4">
                  <button 
                    onClick={handleSave}
                    className="btn-mint px-6 py-3 rounded-lg inline-flex items-center space-x-2"
                    data-testid={`save-content-${section.section_key}`}
                  >
                    <Save size={18} />
                    <span>Save Changes</span>
                  </button>
                  <button 
                    onClick={() => setEditingSection(null)}
                    className="btn-outline px-6 py-3 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs text-[#98FF98] font-mono mb-2">{section.section_key}</p>
                    <h3 className="font-heading text-2xl font-semibold mb-3">{section.title}</h3>
                  </div>
                  <button 
                    onClick={() => handleEdit(section)}
                    className="p-2 hover:bg-[#1A1A1A] rounded-lg transition-colors text-[#98FF98]"
                    data-testid={`edit-content-${section.section_key}`}
                  >
                    <Edit size={18} />
                  </button>
                </div>
                <p className="text-[#A1A1AA] text-sm whitespace-pre-wrap line-clamp-4">{section.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
