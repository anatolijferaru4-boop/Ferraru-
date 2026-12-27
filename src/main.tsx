
import { useState } from 'react';
import {
  Video,
  Image,
  Music,
  WandSparkles,
  Clapperboard,
  Settings,
  FolderOpen,
  User,
  Menu,
  X,
  Upload,
  Play,
  Download,
  Sparkles,
  Clock,
  Film,
  Mic2,
  ChevronRight
} from 'lucide-react';

type Section =
  | 'dashboard'
  | 'video'
  | 'image'
  | 'music'
  | 'projects'
  | 'settings';

export default function App() {
  const [section, setSection] = useState<Section>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('5');
  const [style, setStyle] = useState('Кинематографический');
  const [file, setFile] = useState<File | null>(null);
  const [generating, setGenerating] = useState(false);

  const navigation = [
    { id: 'dashboard', label: 'Главная', icon: WandSparkles },
    { id: 'video', label: 'Генерация видео', icon: Video },
    { id: 'image', label: 'Изображения', icon: Image },
    { id: 'music', label: 'Музыка и песни', icon: Music },
    { id: 'projects', label: 'Мои проекты', icon: FolderOpen },
    { id: 'settings', label: 'Настройки', icon: Settings }
  ] as const;

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('Сначала напишите описание вашего проекта.');
      return;
    }

    setGenerating(true);

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: section,
          prompt,
          duration: Number(duration),
          style
        })
      });

      if (!response.ok) {
        throw new Error('Сервер генерации пока не подключён.');
      }

      alert('Проект отправлен на генерацию!');
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Ошибка при создании проекта.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const title = navigation.find(item => item.id === section)?.label;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>
          <div>
            <h1>FERARU</h1>
            <span>AI STUDIO</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Закрыть меню"
          >
            <X />
          </button>
        </div>

        <div className="sidebar-label">РАБОЧАЯ СТУДИЯ</div>

        <nav className="navigation">
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${
                  section === item.id ? 'active' : ''
                }`}
                onClick={() => {
                  setSection(item.id);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {section === item.id && (
                  <ChevronRight size={16} />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="account-card">
            <div className="account-avatar">
              <User size={20} />
            </div>
            <div>
              <strong>Моя студия</strong>
              <span>Личный аккаунт</span>
            </div>
          </div>
          <p>FERARU AI STUDIO © 2026</p>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            <span>FERARU AI</span>
            <ChevronRight size={15} />
            <strong>{title}</strong>
          </div>

          <div className="topbar-right">
            <span className="status-indicator" />
            <span className="status-text">Студия готова</span>
            <div className="top-avatar">
              <User size={18} />
            </div>
          </div>
        </header>

        <div className="content">
          {section === 'dashboard' && (
            <>
              <section className="welcome">
                <div>
                  <span className="eyebrow">
                    <Sparkles size={15} /> ТВОРЧЕСКАЯ AI-ПЛАТФОРМА
                  </span>
                  <h2>
                    Твоя идея.
                    <br />
                    <span>Твоё искусство.</span>
                  </h2>
                  <p>
                    Создавай музыкальные клипы, изображения и
                    видео с помощью искусственного интеллекта.
                  </p>
                </div>
                <div className="welcome-art">
                  <Clapperboard size={100} strokeWidth={1} />
                  <Sparkles className="art-sparkle" size={28} />
                </div>
              </section>

              <section className="section-heading">
                <div>
                  <h3>Творческая студия</h3>
                  <p>Выбери инструмент для создания проекта.</p>
                </div>
              </section>

              <div className="feature-grid">
                <FeatureCard
                  icon={<Video />}
                  title="AI Video"
                  description="Создание видео по тексту и фотографии."
                  color="purple"
                  onClick={() => setSection('video')}
                />
                <FeatureCard
                  icon={<Image />}
                  title="AI Image"
                  description="Создание реалистичных изображений."
                  color="blue"
                  onClick={() => setSection('image')}
                />
                <FeatureCard
                  icon={<Music />}
                  title="AI Music"
                  description="Песни, вокал и музыкальные композиции."
                  color="pink"
                  onClick={() => setSection('music')}
                />
                <FeatureCard
                  icon={<Clapperboard />}
                  title="AI Director"
                  description="Сценарии и автоматическая организация сцен."
                  color="orange"
                  onClick={() => setSection('video')}
                />
              </div>

              <section className="section-heading">
                <div>
                  <h3>Быстрое создание</h3>
                  <p>Начни новый творческий проект.</p>
                </div>
              </section>

              <button
                className="quick-create"
                onClick={() => setSection('video')}
              >
                <div className="quick-icon">
                  <WandSparkles />
                </div>
                <div>
                  <strong>Создать новый проект</strong>
                  <span>Загрузи фотографию и опиши свою идею</span>
                </div>
                <ChevronRight />
              </button>
            </>
          )}

          {section === 'video' && (
            <GeneratorPanel
              title="AI Video Generator"
              subtitle="Создавай видео по тексту, сценарию и фотографии."
              icon={<Video size={25} />}
              prompt={prompt}
              setPrompt={setPrompt}
              file={file}
              setFile={setFile}
              duration={duration}
              setDuration={setDuration}
              style={style}
              setStyle={setStyle}
              generating={generating}
              onGenerate={handleGenerate}
            />
          )}

          {section === 'image' && (
            <GeneratorPanel
              title="AI Image Generator"
              subtitle="Создавай изображения по текстовым описаниям."
              icon={<Image size={25} />}
              prompt={prompt}
              setPrompt={setPrompt}
              file={file}
              setFile={setFile}
              duration={duration}
              setDuration={setDuration}
              style={style}
              setStyle={setStyle}
              generating={generating}
              onGenerate={handleGenerate}
            />
          )}

          {section === 'music' && (
            <GeneratorPanel
              title="AI Music Generator"
              subtitle="Создавай песни, вокал и музыкальные композиции."
              icon={<Music size={25} />}
              prompt={prompt}
              setPrompt={setPrompt}
              file={file}
              setFile={setFile}
              duration={duration}
              setDuration={setDuration}
              style={style}
              setStyle={setStyle}
              generating={generating}
              onGenerate={handleGenerate}
            />
          )}

          {section === 'projects' && (
            <div className="empty-state">
              <FolderOpen size={48} />
              <h2>Мои проекты</h2>
              <p>Здесь будут храниться созданные видео, музыка и изображения.</p>
              <button
                className="primary-button"
                onClick={() => setSection('video')}
              >
                Создать проект
              </button>
            </div>
          )}

          {section === 'settings' && (
            <div className="settings-panel">
              <h2>Настройки студии</h2>
              <p>Управление параметрами FERARU AI STUDIO.</p>
              <div className="settings-row">
                <span>Название приложения</span>
                <strong>FERARU AI STUDIO</strong>
              </div>
              <div className="settings-row">
                <span>Версия</span>
                <strong>1.0.0</strong>
              </div>
              <div className="settings-row">
                <span>Статус интерфейса</span>
                <strong>Активен</strong>
              </div>
              <div className="settings-row">
                <span>AI API</span>
                <strong>Требуется подключение</strong>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  color,
  onClick
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button className="feature-card" onClick={onClick}>
      <div className={`feature-icon ${color}`}>
        {icon}
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
      <span className="card-arrow">
        <ChevronRight size={17} />
      </span>
    </button>
  );
}

function GeneratorPanel({
  title,
  subtitle,
  icon,
  prompt,
  setPrompt,
  file,
  setFile,
  duration,
  setDuration,
  style,
  setStyle,
  generating,
  onGenerate
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  prompt: string;
  setPrompt: (value: string) => void;
  file: File | null;
  setFile: (value: File | null) => void;
  duration: string;
  setDuration: (value: string) => void;
  style: string;
  setStyle: (value: string) => void;
  generating: boolean;
  onGenerate: () => void;
}) {
  return (
    <section className="generator-panel">
      <div className="generator-heading">
        <div className="generator-icon">{icon}</div>
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <label className="field-label">Опиши свою идею</label>
      <textarea
        className="prompt-input"
        value={prompt}
        onChange={event => setPrompt(event.target.value)}
        placeholder="Например: красивая девушка поёт современную песню и танцует на сцене..."
        rows={5}
      />

      <label className="field-label">Загрузи фотографию или референс</label>
      <label className="upload-zone">
        <input
          type="file"
          accept="image/*"
          onChange={event =>
            setFile(event.target.files?.[0] ?? null)
          }
          hidden
        />
        <Upload size={30} />
        <strong>
          {file ? file.name : 'Нажми, чтобы загрузить фотографию'}
        </strong>
        <span>Поддерживаются JPG, PNG и WebP</span>
      </label>

      <div className="options-grid">
        <div>
          <label className="field-label">Стиль</label>
          <select
            value={style}
            onChange={event => setStyle(event.target.value)}
          >
            <option>Кинематографический</option>
            <option>Реалистичный</option>
            <option>Музыкальный клип</option>
            <option>Танцевальный</option>
            <option>Анимационный</option>
          </select>
        </div>

        <div>
          <label className="field-label">Продолжительность проекта</label>
          <select
            value={duration}
            onChange={event => setDuration(event.target.value)}
          >
            <option value="1">1 минута</option>
            <option value="3">3 минуты</option>
            <option value="5">5 минут</option>
            <option value="10">10 минут</option>
            <option value="15">15 минут</option>
            <option value="30">30 минут</option>
            <option value="45">45 минут</option>
            <option value="60">60 минут</option>
          </select>
        </div>
      </div>

      <button
        className="primary-button generate-button"
        onClick={onGenerate}
        disabled={generating}
      >
        {generating ? (
          <>
            <Clock size={19} /> Отправка задания...
          </>
        ) : (
          <>
            <WandSparkles size={19} /> Создать проект
          </>
        )}
      </button>

      <p className="generator-note">
        <Sparkles size={14} />
        Для реальной генерации необходимо подключить AI API.
      </p>
    </section>
  );
}
