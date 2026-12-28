import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Video, Image as ImageIcon, Music, WandSparkles,
  Clapperboard, Settings, FolderOpen, Menu, X,
  Upload, Download, Sparkles, Clock, Plus, Home,
  Film, CheckCircle2, Loader2, Trash2, ArrowRight,
  Layers, Mic2, MonitorPlay, User, Zap
} from 'lucide-react';

type GeneratorType = 'video' | 'image' | 'music';

type Project = {
  id: string;
  name: string;
  type: GeneratorType;
  status: string;
  createdAt: string;
};

const navigation = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'video', label: 'AI Видео', icon: Video },
  { id: 'image', label: 'AI Изображения', icon: ImageIcon },
  { id: 'music', label: 'AI Музыка', icon: Music },
  { id: 'director', label: 'AI Director', icon: WandSparkles },
  { id: 'projects', label: 'Мои проекты', icon: FolderOpen },
  { id: 'settings', label: 'Настройки', icon: Settings },
];

const generatorInfo = {
  video: {
    title: 'AI Генератор видео',
    subtitle: 'Создавай впечатляющие видео с помощью искусственного интеллекта.',
    placeholder: 'Опиши видео, которое хочешь создать...',
    button: 'Создать видео',
    icon: Video,
  },
  image: {
    title: 'AI Генератор изображений',
    subtitle: 'Превращай свои идеи в красивые изображения.',
    placeholder: 'Опиши изображение, которое хочешь создать...',
    button: 'Создать изображение',
    icon: ImageIcon,
  },
  music: {
    title: 'AI Генератор музыки',
    subtitle: 'Создавай оригинальные песни и музыкальные композиции.',
    placeholder: 'Опиши песню, музыку или стиль исполнения...',
    button: 'Создать музыку',
    icon: Music,
  },
};

function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Реалистичный');
  const [duration, setDuration] = useState('10');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);

  const isGenerator = ['video', 'image', 'music'].includes(activePage);
  const generatorType: GeneratorType = isGenerator
    ? activePage as GeneratorType
    : 'video';

  const info = generatorInfo[generatorType];

  const changePage = (page: string) => {
    setActivePage(page);
    setMobileMenu(false);
    setMessage('');
  };

  const generateProject = async () => {
    if (!prompt.trim()) {
      setMessage('Сначала напиши описание своего проекта.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: generatorType,
          prompt: prompt.trim(),
          duration: Number(duration),
          style,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const data = await response.json();

      const project: Project = {
        id: String(data.id || Date.now()),
        name: prompt.trim(),
        type: generatorType,
        status: data.status || 'Отправлен',
        createdAt: new Date().toLocaleString('ru-RU'),
      };

      setProjects(previous => [project, ...previous]);
      setMessage('Запрос успешно отправлен!');
      setPrompt('');
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Не удалось отправить запрос. Проверь подключение сервера.'
      );
    } finally {
      setLoading(false);
    }
  };

  const uploadFile = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Выбери изображение.');
      return;
    }

    setSelectedFile(file);
    setMessage('Изображение выбрано.');
  };

  const deleteProject = (id: string) => {
    setProjects(previous => previous.filter(project => project.id !== id));
  };

  const renderGenerator = () => {
    const Icon = info.icon;

    return (
      <div className="page-content">
        <div className="page-heading">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} /> ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ
            </span>
            <h1>{info.title}</h1>
            <p>{info.subtitle}</p>
          </div>
        </div>

        <div className="generator-layout">
          <section className="panel generator-panel">
            <div className="panel-heading">
              <div className="icon-box"><Icon size={23} /></div>
              <div>
                <h2>Создание проекта</h2>
                <p>Настрой параметры генерации</p>
              </div>
            </div>

            <label className="field-label">Описание проекта</label>
            <textarea
              value={prompt}
              onChange={event => setPrompt(event.target.value)}
              placeholder={info.placeholder}
              rows={5}
            />

            <label className="field-label">Стиль генерации</label>
            <select value={style} onChange={event => setStyle(event.target.value)}>
              <option>Реалистичный</option>
              <option>Кинематографический</option>
              <option>Аниме</option>
              <option>3D</option>
              <option>Художественный</option>
              <option>Музыкальный клип</option>
            </select>

            <label className="field-label">Продолжительность</label>
            <select value={duration} onChange={event => setDuration(event.target.value)}>
              <option value="5">5 секунд</option>
              <option value="10">10 секунд</option>
              <option value="15">15 секунд</option>
              <option value="30">30 секунд</option>
              <option value="60">60 секунд</option>
              <option value="120">120 секунд</option>
            </select>

            <label className="field-label">Исходное изображение</label>
            <div className="upload-area" onClick={() => fileInput.current?.click()}>
              <Upload size={27} />
              <strong>{selectedFile ? selectedFile.name : 'Загрузить изображение'}</strong>
              <span>Нажми для выбора файла</span>
              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                hidden
                onChange={event => uploadFile(event.target.files?.[0])}
              />
            </div>

            {selectedFile && (
              <button className="remove-file" onClick={() => setSelectedFile(null)}>
                <Trash2 size={15} /> Удалить изображение
              </button>
            )}

            {message && <div className="message">{message}</div>}

            <button
              className="primary-button generate-button"
              onClick={generateProject}
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="spin" size={19} /> Отправка...</>
              ) : (
                <><Sparkles size={19} /> {info.button}</>
              )}
            </button>

            <p className="small-note">
              Для настоящей генерации необходимо подключить сервер и AI API.
              Изображение пока выбирается только в интерфейсе.
            </p>
          </section>

          <section className="panel preview-panel">
            <div className="panel-heading">
              <div>
                <h2>Предварительный просмотр</h2>
                <p>Результат твоей генерации</p>
              </div>
            </div>
            <div className="preview-screen">
              <div className="preview-icon"><MonitorPlay size={52} /></div>
              <h3>Здесь появится твой результат</h3>
              <p>Опиши идею и отправь запрос на создание.</p>
            </div>
            <div className="preview-footer">
              <span><Clock size={15} /> {duration} сек.</span>
              <span><Layers size={15} /> {style}</span>
            </div>
          </section>
        </div>
      </div>
    );
  };

  const renderHome = () => (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={15} /> FERARU AI STUDIO
          </span>
          <h1>Твори без<br /><span>ограничений.</span></h1>
          <p>Создавай видео, изображения и музыку с помощью искусственного интеллекта.</p>
          <button className="primary-button" onClick={() => changePage('video')}>
            Начать создавать <ArrowRight size={18} />
          </button>
        </div>
        <div className="hero-art">
          <div className="hero-orb"><WandSparkles size={75} /></div>
          <div className="floating-icon floating-one"><Video size={24} /></div>
          <div className="floating-icon floating-two"><Music size={24} /></div>
          <div className="floating-icon floating-three"><ImageIcon size={24} /></div>
        </div>
      </section>

      <div className="section-title">
        <div><h2>Твои инструменты</h2><p>Выбери, что хочешь создать</p></div>
      </div>

      <div className="feature-grid">
        <FeatureCard icon={<Video />} title="AI Видео" description="Создавай видеоролики по текстовому описанию." color="purple" onClick={() => changePage('video')} />
        <FeatureCard icon={<ImageIcon />} title="AI Изображения" description="Генерируй красивые изображения и фотографии." color="blue" onClick={() => changePage('image')} />
        <FeatureCard icon={<Music />} title="AI Музыка" description="Создавай песни, музыку и клипы." color="pink" onClick={() => changePage('music')} />
        <FeatureCard icon={<WandSparkles />} title="AI Director" description="Инструменты для автоматизации творчества." color="orange" onClick={() => changePage('director')} />
      </div>

      <div className="section-title">
        <div><h2>Статистика</h2><p>Твоя творческая мастерская</p></div>
      </div>

      <div className="stats-grid">
        <StatCard icon={<Film />} title="Проекты" value={projects.length} />
        <StatCard icon={<Sparkles />} title="AI инструменты" value="4" />
        <StatCard icon={<CheckCircle2 />} title="Статус" value="Активен" />
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="page-content">
      <div className="page-heading">
        <div><h1>Мои проекты</h1><p>Все твои проекты в одном месте.</p></div>
        <button className="primary-button" onClick={() => changePage('video')}>
          <Plus size={18} /> Новый проект
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state panel">
          <FolderOpen size={55} />
          <h2>Пока нет проектов</h2>
          <p>Создай свой первый проект в FERARU AI STUDIO.</p>
          <button className="primary-button" onClick={() => changePage('video')}>
            Создать проект
          </button>
        </div>
      ) : (
        <div className="projects-list">
          {projects.map(project => (
            <div className="project-item panel" key={project.id}>
              <div className="project-icon">
                {project.type === 'video' ? <Video /> :
                 project.type === 'image' ? <ImageIcon /> : <Music />}
              </div>
              <div className="project-info">
                <strong>{project.name}</strong>
                <span>{project.createdAt}</span>
                <span>{project.status}</span>
              </div>
              <button className="icon-button" onClick={() => deleteProject(project.id)} title="Удалить проект">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderDirector = () => (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <span className="eyebrow"><WandSparkles size={14} /> УМНЫЙ ПОМОЩНИК</span>
          <h1>AI Director</h1>
          <p>Твоя творческая студия для планирования видео и музыкальных проектов.</p>
        </div>
      </div>

      <div className="feature-grid">
        <FeatureCard icon={<Clapperboard />} title="Сценарий" description="Подготовка идей и сценариев для видео." color="purple" onClick={() => changePage('video')} />
        <FeatureCard icon={<Mic2 />} title="Музыкальный проект" description="Переход к созданию песен и музыки." color="pink" onClick={() => changePage('music')} />
        <FeatureCard icon={<ImageIcon />} title="Визуальный образ" description="Создание изображений для проекта." color="blue" onClick={() => changePage('image')} />
      </div>

      <div className="panel director-panel">
        <h2>Рабочее пространство AI Director</h2>
        <p>Выбери инструмент выше, чтобы начать работу над творческим проектом.</p>
        <button className="primary-button" onClick={() => changePage('video')}>
          Начать работу <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="page-content">
      <div className="page-heading">
        <div><h1>Настройки</h1><p>Настрой свою творческую студию.</p></div>
      </div>
      <div className="panel settings-panel">
        <div className="settings-profile">
          <div className="profile-avatar"><User size={30} /></div>
          <div><h2>FERARU AI STUDIO</h2><p>Твоя персональная AI-студия</p></div>
        </div>
        <div className="settings-row">
          <div><strong>Название приложения</strong><p>FERARU AI STUDIO</p></div>
          <CheckCircle2 size={20} />
        </div>
        <div className="settings-row">
          <div><strong>Версия</strong><p>1.0.0</p></div>
          <span>V1</span>
        </div>
        <div className="settings-row">
          <div><strong>Интерфейс</strong><p>Русский язык</p></div>
          <CheckCircle2 size={20} />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}

        <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
          <div className="brand">
            <div className="brand-logo"><Sparkles size={25} /></div>
            <div><strong>FERARU</strong><span>AI STUDIO</span></div>
            <button className="close-menu" onClick={() => setMobileMenu(false)}><X /></button>
          </div>

          <div className="sidebar-label">МЕНЮ</div>
          <nav>
            {navigation.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => changePage(item.id)}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>
                  {activePage === item.id && <span className="active-dot" />}
                </button>
              );
            })}
          </nav>

          <div className="sidebar-bottom">
            <div className="sidebar-card">
              <Sparkles size={20} />
              <strong>Твори больше</strong>
              <p>Твои идеи заслуживают воплощения.</p>
              <button onClick={() => changePage('video')}>Создать <ArrowRight size={15} /></button>
            </div>
            <div className="sidebar-version">FERARU AI STUDIO © 2026</div>
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <button className="menu-button" onClick={() => setMobileMenu(true)}><Menu size={23} /></button>
            <div className="breadcrumb">
              <span>FERARU AI STUDIO</span><span>/</span>
              <strong>{navigation.find(item => item.id === activePage)?.label || 'Главная'}</strong>
            </div>
            <div className="topbar-right">
              <div className="online-status"><span /> Онлайн</div>
              <div className="top-avatar"><User size={19} /></div>
            </div>
          </header>

          {activePage === 'home' && renderHome()}
          {isGenerator && renderGenerator()}
          {activePage === 'projects' && renderProjects()}
          {activePage === 'director' && renderDirector()}
          {activePage === 'settings' && renderSettings()}

          <footer className="footer">
            <span>FERARU AI STUDIO</span>
            <span>Создавай. Вдохновляй. Твори.</span>
          </footer>
        </main>
      </div>
    </>
  );
}

function FeatureCard({
  icon, title, description, color, onClick,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button className="feature-card panel" onClick={onClick}>
      <div className={`feature-icon ${color}`}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="card-arrow"><ArrowRight size={18} /></span>
    </button>
  );
}

function StatCard({
  icon, title, value,
}: {
  icon: ReactNode;
  title: string;
  value: string | number;
}) {
  return (
    <div className="stat-card panel">
      <div className="stat-icon">{icon}</div>
      <div><span>{title}</span><strong>{value}</strong></div>
    </div>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

* { box-sizing: border-box; }
body { margin: 0; background: #090b14; color: #f5f6ff; font-family: Inter, Arial, sans-serif; }
button, input, textarea, select { font: inherit; }
button { cursor: pointer; }
.app { min-height: 100vh; display: flex; background: #090b14; }
.sidebar { width: 255px; flex-shrink: 0; background: #101321; border-right: 1px solid #24283b; padding: 25px 17px; display: flex; flex-direction: column; min-height: 100vh; position: sticky; top: 0; height: 100vh; }
.brand { display: flex; align-items: center; gap: 11px; padding: 0 8px 30px; }
.brand-logo { width: 43px; height: 43px; border-radius: 14px; background: linear-gradient(135deg,#8657ff,#4a36d9); display: grid; place-items: center; box-shadow: 0 5px 22px #7854ff55; }
.brand strong, .brand span { display: block; }
.brand strong { font-size: 18px; letter-spacing: 1px; }
.brand span { color: #9299b3; font-size: 10px; letter-spacing: 3px; margin-top: 3px; }
.sidebar-label { color: #777f9c; font-size: 10px; font-weight: 800; letter-spacing: 2px; padding: 12px; }
.sidebar nav { display: grid; gap: 6px; }
.nav-item { display: flex; align-items: center; gap: 13px; border: 0; background: transparent; color: #a7aec5; border-radius: 11px; padding: 13px 12px; text-align: left; font-size: 13px; transition: .2s; }
.nav-item:hover { background: #1c2034; color: white; }
.nav-item.active { background: linear-gradient(90deg,#6545d733,#6545d711); color: #b7a5ff; border: 1px solid #7458dd44; }
.active-dot { width: 6px; height: 6px; border-radius: 50%; background: #9c7cff; margin-left: auto; }
.sidebar-bottom { margin-top: auto; }
.sidebar-card { padding: 17px; border-radius: 15px; background: linear-gradient(140deg,#29204b,#171a30); border: 1px solid #51408066; }
.sidebar-card > svg { color: #b49aff; }
.sidebar-card strong { display: block; margin-top: 12px; font-size: 13px; }
.sidebar-card p { color: #a9a6c0; font-size: 11px; line-height: 1.6; }
.sidebar-card button { background: transparent; border: 0; color: #c4b5ff; display: flex; align-items: center; gap: 7px; font-size: 12px; padding: 5px 0; }
.sidebar-version { color: #626a83; font-size: 9px; text-align: center; margin-top: 20px; }
.main { flex: 1; min-width: 0; }
.t
