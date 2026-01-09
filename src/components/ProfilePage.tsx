import { User, Users, ShoppingBag, Settings, LogOut, ChevronRight } from 'lucide-react';
import { UserProfile } from '../App';

interface ProfilePageProps {
  userProfile: UserProfile | null;
  onUpdateProfile: (profile: UserProfile) => void;
  onNavigateToReferral: () => void;
}

export function ProfilePage({
  userProfile,
  onUpdateProfile,
  onNavigateToReferral,
}: ProfilePageProps) {
  if (!userProfile) {
    return (
      <div className="space-y-6 pb-24">
        <h1 className="text-2xl font-bold">Профиль</h1>
        <div className="text-center py-12">
          <p className="text-red-300/60">Загрузка профиля...</p>
        </div>
      </div>
    );
  }

  const handleEditProfile = () => {
    const newNickname = prompt('Введите новый никнейм:', userProfile.nickname);
    if (newNickname && newNickname.trim()) {
      onUpdateProfile({
        ...userProfile,
        nickname: newNickname.trim(),
      });
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <h1 className="text-2xl font-bold">Профиль</h1>

      {/* User Card */}
      <div className="bg-gradient-to-br from-red-900/50 to-red-800/30 rounded-xl p-6 border border-red-800/50">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-red-600 to-red-800 flex-shrink-0">
            <img
              src={userProfile.avatar}
              alt={userProfile.nickname}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-1">{userProfile.nickname}</h2>
            <p className="text-red-300/60 text-sm">PlayStation Игрок</p>
          </div>
        </div>
        <button
          onClick={handleEditProfile}
          className="w-full bg-red-950/50 hover:bg-red-900/50 border border-red-800/50 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
        >
          <Settings className="w-4 h-4" />
          Редактировать профиль
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-5 h-5 text-red-500" />
            <span className="text-sm text-red-300/60">Покупки</span>
          </div>
          <div className="text-2xl font-bold">0</div>
        </div>
        <div className="bg-gradient-to-br from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-red-500" />
            <span className="text-sm text-red-300/60">Рефералы</span>
          </div>
          <div className="text-2xl font-bold">0</div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-2">
        <button
          onClick={onNavigateToReferral}
          className="w-full bg-gradient-to-r from-red-950/50 to-red-900/30 rounded-xl p-4 border border-red-900/30 hover:border-red-600 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-900/50 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Реферальная программа</div>
              <div className="text-sm text-red-300/60">Приглашайте друзей и получайте бонусы</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 transition-transform" />
        </button>

        <button className="w-full bg-gradient-to-r from-red-950/50 to-red-900/30 rounded-xl p-4 border border-red-900/30 hover:border-red-600 transition-all flex items-center justify-between group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-900/50 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-left">
              <div className="font-semibold">История покупок</div>
              <div className="text-sm text-red-300/60">Ваши заказы и коды</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 transition-transform" />
        </button>

        <button className="w-full bg-gradient-to-r from-red-950/50 to-red-900/30 rounded-xl p-4 border border-red-900/30 hover:border-red-600 transition-all flex items-center justify-between group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-900/50 rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Настройки</div>
              <div className="text-sm text-red-300/60">Управление аккаунтом</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Info */}
      <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 rounded-xl p-4 border border-blue-700/30">
        <div className="flex items-start gap-3">
          <div className="text-2xl">ℹ️</div>
          <div className="text-sm text-blue-200/90">
            <div className="font-semibold mb-1">Данные из Telegram Mini App</div>
            <div className="text-blue-300/70">
              Ваш никнейм и аватар автоматически загружаются из вашего Telegram аккаунта
            </div>
          </div>
        </div>
      </div>

      {/* Logout */}
      <button className="w-full bg-gradient-to-r from-red-950/30 to-red-900/20 border border-red-800/30 text-red-400 hover:text-red-300 hover:border-red-700/50 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
        <LogOut className="w-4 h-4" />
        Выйти
      </button>
    </div>
  );
}
