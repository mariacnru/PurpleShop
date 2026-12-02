import toPersianDate from '../../../../../lib/helpers/date';

const UserProfile = ({ userInfo }) => {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-purple-500/20 bg-purple-500/10">
        <img src="/assets/static/user.svg" className="size-6 opacity-80" alt="User avatar" />
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-zinc-200">{userInfo?.name || 'کاربر شاپینو'}</p>
        <p className="truncate text-xs font-semibold text-zinc-200">
          {userInfo.roles.includes('ADMIN') || userInfo.roles.includes('SELLER')
            ? 'فروشنده'
            : 'کاربر'}
        </p>

        <p className="text-[10px] font-light text-zinc-500">
          عضویت از {toPersianDate(userInfo?.createdAt)}
        </p>
      </div>
    </div>
  );
};

export default UserProfile;
