import toPersianDate from '../../../../lib/helpers/date';
import Message from './Fragments/Message';
import UserProfile from './Fragments/UserProfile';

const Comment = ({ content, createdAt, user }) => {
  return (
    <article className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition-colors hover:border-zinc-700">
      <div className="flex items-center justify-between gap-3">
        <UserProfile userInfo={user} />

        <time className="shrink-0 text-[11px] text-zinc-500">
          {new Intl.DateTimeFormat('fa-IR').format(new Date(createdAt))}
        </time>
      </div>

      <div className="h-px bg-zinc-800" />

      <Message message={content} />
    </article>
  );
};

export default Comment;
