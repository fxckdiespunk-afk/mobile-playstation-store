import { Copy, Users, Gift, TrendingUp, Check } from 'lucide-react';
import { UserProfile } from '../App';
import { useState } from 'react';

interface ReferralPageProps {
  userProfile: UserProfile | null;
}

export function ReferralPage({ userProfile }: ReferralPageProps) {
  const [copied, setCopied] = useState(false);

  if (!userProfile) {
    return (
      <div className="space-y-6 pb-24">
        <h1 className="text-2xl font-bold">Реферальная программа</h1>
        <div className="text-center py-12">
          <p className="text-red-300/60">Загрузка...</p>
        </div>
      </div>
    );
  }

  const referralLink = `https://t.me/tokarnya_store_bot?start=${userProfile.referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold mb-2">Реферальная программа</h1>
        <p className="text-red-300/60">
          Приглашайте друзей и получайте бонусы от их покупок
        </p>
      </div>

      {/* Hero Card */}
      <div className="bg-gradient-to-br from-red-900/50 via-red-800/40 to-red-900/50 rounded-2xl p-6 border border-red-800/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="relative z-10 text-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Получайте 5% с каждой покупки</h2>
          <p className="text-red-200/80 mb-6">
            Ваши друзья получат скидку 3%, а вы — 5% от их покупок
          </p>
        </div>
      </div>

      {/* Referral Code */}
      <div className="bg-gradient-to-br from-red-950/50 to-red-900/30 rounded-xl p-6 border border-red-900/30">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-red-500" />
          <h3 className="font-bold">Ваш реферальный код</h3>
        </div>
        <div className="bg-red-950/50 border border-red-800/50 rounded-lg p-4 mb-3">
          <div className="text-center text-2xl font-mono font-bold text-red-400 mb-1">
            {userProfile.referralCode}
          </div>
          <div className="text-center text-xs text-red-300/60">
            Поделитесь этим кодом с друзьями
          </div>
        </div>
        <button
          onClick={handleCopy}
          className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
            copied
              ? 'bg-green-600 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              Скопировано!
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              Скопировать ссылку
            </>
          )}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-red-500" />
            <span className="text-sm text-red-300/60">Рефералов</span>
          </div>
          <div className="text-3xl font-bold">0</div>
        </div>
        <div className="bg-gradient-to-br from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-red-500" />
            <span className="text-sm text-red-300/60">Заработано</span>
          </div>
          <div className="text-3xl font-bold">0 ₽</div>
        </div>
      </div>

      {/* How it Works */}
      <div>
        <h3 className="font-bold mb-4">Как это работает?</h3>
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <div className="font-semibold mb-1">Поделитесь ссылкой</div>
                <div className="text-sm text-red-300/70">
                  Отправьте реферальную ссылку друзьям в Telegram
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <div className="font-semibold mb-1">Друзья регистрируются</div>
                <div className="text-sm text-red-300/70">
                  Они получают скидку 3% на первую покупку
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-950/50 to-red-900/30 p-4 rounded-xl border border-red-900/30">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <div className="font-semibold mb-1">Получайте бонусы</div>
                <div className="text-sm text-red-300/70">
                  Вы получаете 5% от каждой их покупки
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gradient-to-br from-red-900/20 to-red-950/30 rounded-xl p-6 border border-red-900/30">
        <h3 className="font-bold mb-4">Преимущества программы</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💰</div>
            <div>
              <div className="font-semibold mb-1">Пассивный доход</div>
              <div className="text-sm text-red-300/70">
                Зарабатывайте с каждой покупки ваших рефералов
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-2xl">🎁</div>
            <div>
              <div className="font-semibold mb-1">Бонусы для друзей</div>
              <div className="text-sm text-red-300/70">
                Ваши друзья получают скидку на первую покупку
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-2xl">♾️</div>
            <div>
              <div className="font-semibold mb-1">Без ограничений</div>
              <div className="text-sm text-red-300/70">
                Приглашайте неограниченное количество друзей
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 rounded-xl p-4 border border-blue-700/30">
        <div className="flex items-start gap-3">
          <div className="text-2xl">ℹ️</div>
          <div className="text-sm text-blue-200/90">
            <div className="font-semibold mb-1">Требуется база данных</div>
            <div className="text-blue-300/70">
              Для полной функциональности реферальной системы подключите Supabase. 
              Это позволит отслеживать рефералов и начисления в реальном времени.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
