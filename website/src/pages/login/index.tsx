import c from 'ansi-colors';
import { useNavigate } from 'react-router-dom';
import { useTerminal } from '@/hooks/useTerminal';
import { DashBorder } from '@/components/others/DashBorder';
import { cx } from '@/utils/cx';
import { api } from '@/api';

c.enabled = true;

const BANNER = `${c.blue(` \\      ${c.red('oo')}
  \\____|\\mm   ${c.gray('~ Master')}
  //_//\\ \\_\\
 /K-9/  \\/_/
/___/_____\\
${c.gray('-----------')}`)}

${c.blue('[K-9]')} 🚀  Welcome aboard ${c.blue('T.A.R.D.I.S')}, Master.
${c.blue('[K-9]')} 🔧  Sonic screwdriver at the ready. 
${c.blue('[K-9]')} 🌟  Initiating ${c.blue('LOGIN')} sequence ...
`;

const verify = async (username: string, password: string) => {
  try {
    return await api.user.login(username, password);
  } catch (error) {
    return false;
  }
}

export default () => {
  const navigate = useNavigate();
  const { ref, loaded } = useTerminal(async (t) => {
    await t.println(BANNER);
    await t.println(t.skyline('/login'));
    for (let i = 0; i < 3; i++) {
      const username = await t.readline(c.dim('> username: '));
      const password = await t.readline(c.dim('> password: '), '*');
      const valid = await verify(username, password);
      await t.println(valid
        ? `\n${c.blue('[K-9]')} ${c.green('Affirmative, Master. Access granted.')}`
        : `\n${c.blue('[K-9]')} ${c.red('Negative, Master. Please verify and input again.')}`);
      if (valid) {
        await t.readline(`${c.blue('[K-9]')} ${c.dim('Press <Enter> to redirect...')}`, '');
        return navigate('/');
      }
    }
    await t.println(c.red(`${c.blue('[K-9]')} MULTIPLE FAILURES DETECTED! SEC-U-RI-TY OVERRIDE: EX-TER-MIN-ATE! EX-TER-MIN-ATE!`));
  });

  return (
    <div className="size-full p-4 relative">
      <div className="size-full relative">
        <DashBorder />
        <div className="h-full p-4 relative">
          <div ref={ref} className={cx('h-full text-xs overflow-hidden', { 'hidden': !loaded })} />
        </div>
      </div>
    </div>
  );
}
