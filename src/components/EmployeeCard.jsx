

export default function EmployeeCard({ user }) {
    return (
        <article className="employee-card">
            <img
                className="employee-card__photo"
                src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${user.id}`}
                onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/avatar-placeholder.svg';
                }}
                alt={user.name}
            />
            <div className="employee-card__body">
                <h3 className="employee-card__name">{user.name}</h3>
                <p className="employee-card__role">
                    {user.company?.name || '-'} · {user.company?.catchPhrase || ''}
                </p>
            </div>
            <div className="employee-card__meta">
                <span>{user.email}</span>
                <a href={`tel:${user.phone}`}>Подзвонити</a>
            </div>
        </article>
    );
}