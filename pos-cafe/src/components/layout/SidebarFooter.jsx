import { COLORS } from '../../constants/colors'
const DefaultAvatar = ({ name }) => {
    const initials = name
        ?.split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .slice(0, 2)
        .join('') || 'U'

    return (
        <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-[12px]"
            style={{ background: COLORS.primaryLight }}
        >
            {initials}
        </div>
    )
}
const SidebarFooterUser = ({ user }) => {
    return (
        <div className="p-3 border-t border-white/10 flex items-center gap-3">
            {user?.profilePic ? (
                <img
                    src={user.profilePic}
                    className="w-3 h-3 rounded-full object-cover"
                    alt="avatar"
                />
            ) : (
                <DefaultAvatar name={user?.name} /> 
            )}

            <div className="flex flex-col leading-tight">
                <span className="text-white text-[12px] font-medium">
                    {user?.name}
                </span>
                <span className="text-white/50 text-[11px]">
                    @{user?.username}
                </span>
            </div>
        </div>
    )
}

export default SidebarFooterUser