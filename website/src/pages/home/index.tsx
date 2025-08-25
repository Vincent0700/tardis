import { cx } from '@/utils/cx';
import { useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';

const menus = [
  { name: 'blog', zh: '技术·博客', icon: <img className="h-9.5" alt="blog" src="/static/icons/icon_tardis.webp" /> },
  { name: 'toolbox', zh: '实用·工具', icon: <img className="h-10" alt="toolbox" src="/static/icons/icon_sonic_screwdrive.webp" /> },
  { name: 'photos', zh: '生活·摄影', icon: <img className="h-10 pr-1" alt="photos" src="/static/icons/icon_camera.webp" /> },
  { name: 'datasets', zh: '数据·集合', icon: <img className="h-10 pr-1" alt="datasets" src="/static/icons/icon_k9.webp" /> },
]

export default () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selected = useMemo(() => menus.find(t => location.pathname.includes('/' + t.name)), [location.pathname]);
  return (
    <>
      <div 
        className="absolute inset-0 bg-cover opacity-10 saturate-75 -z-2"
        style={{ 
          backgroundImage: `url(/static/images/poster_doctors.webp)`, 
          backgroundPosition: 'top center',
          boxShadow: 'inset 0 0 64px rgba(0, 0, 0)',
        }}
      />
      <div className="h-14 flex items-center justify-between font-mono text-neutral-300 text-xs bg-black/30 shadow-[0_0_4px_black] border-2 border-white/5 backdrop-blur-lg">
        <div className="h-full flex">
          {menus.map((item) => (
            <div 
              key={item.name} 
              onClick={() => navigate('/' + item.name)}
              className={cx(
                'pl-2.5 pr-3.5 h-full flex justify-center items-center gap-1 relative border-r-2 select-none cursor-pointer',
                'border-white/5 text-shadow-[0_0_4px_black]',
                'hover:brightness-125 active:brightness-110',
                { 'text-yellow-500/80': selected?.name === item.name }
              )}>
                <div className={cx('absolute inset-1 border-2 border-yellow-500/20', { hidden: selected?.name !== item.name })} />
                {item.icon}
                <div className="flex flex-col justify-center items-center">
                  <div className="text-[10px] font-bold text-neutral-400">{item.name.toUpperCase()}</div>
                  <div className="font-medium whitespace-nowrap">{item.zh}</div>
                </div>
            </div>
          ))}
        </div>
        <div className="pr-2 h-full flex items-center select-none">
          <div className="rounded-full bg-green-400/10 overflow-hidden border border-blue-400 h-10 relative">
            <img src="/static/icons/icon_doctor_10.webp" alt="avatar" className="h-full" />
          </div>
          <div 
            className="px-3 h-full flex flex-col justify-center items-center cursor-pointer hover:brightness-125 active:brightness-110"
            onClick={() => navigate("/login")}>
            <div className="text-[10px] font-bold text-neutral-400">LOGIN</div>
            <div className="font-medium">登录</div>
          </div>
        </div>
      </div>
      <div className="absolute top-14 bottom-0 left-0 right-0 overflow-auto">
        <Outlet />
      </div>
    </>
  )
}
