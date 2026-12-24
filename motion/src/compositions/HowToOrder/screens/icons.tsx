// Small line icons used by the shop and checkout screens.
const s = (c: string, w = 1.8) => ({stroke: c, strokeWidth: w, fill: 'none'});
export const Menu = () => <svg className="ic" viewBox="0 0 24 24"><path d="M4 8h16M4 16h11" {...s('#211914', 2)} strokeLinecap="round" /></svg>;
export const Bag = ({c = '#211914', size}: {c?: string; size?: number}) => (
  <svg className={size ? undefined : 'ic'} width={size} height={size} viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z" {...s(c)} strokeLinejoin="round" /><path d="M9 10V7a3 3 0 0 1 6 0v3" {...s(c)} /></svg>
);
export const Back = ({c = '#211914'}: {c?: string}) => <svg className="ic" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" {...s(c, 2)} strokeLinecap="round" /></svg>;
export const Gift = ({c = '#7A6448', size = 30}: {c?: string; size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 52 52" style={{flex: 'none'}}><rect x="7" y="20" width="38" height="26" rx="3" {...s(c, 3)} /><rect x="4" y="13" width="44" height="9" rx="2" {...s(c, 3)} /><path d="M26 13v33M26 13c-4-9-15-8-12-1M26 13c4-9 15-8 12-1" {...s(c, 3)} /></svg>
);
export const Lock = ({c = '#6E645B'}: {c?: string}) => <svg width="12" height="14" viewBox="0 0 22 26"><rect x="1" y="11" width="20" height="14" rx="3" fill={c} /><path d="M5 11V7a6 6 0 0 1 12 0v4" {...s(c, 3)} /></svg>;
export const Check = ({size = 28}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="#3F6B4A" /><path d="M8 14.5l4 4 8-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const WhatsApp = ({size = 26}: {size?: number}) => (
  <svg viewBox="0 0 40 40" width={size} height={size}><path d="M20 5a15 15 0 0 0-13 22.5L5 35l7.8-2A15 15 0 1 0 20 5z" fill="none" stroke="#fff" strokeWidth="3" /><path d="M14.5 13.5c0 6.5 5.5 12 12 12l1.8-2.8-3.6-1.8-1.8 1.8c-1.8-.9-3.6-2.7-4.5-4.5l1.8-1.8-1.8-3.6z" fill="#fff" /></svg>
);
const tab = '#8a7f74';
export const TabIcons = {
  mugs: <svg viewBox="0 0 24 24"><path d="M6 5h12l-1.4 15H7.4z" {...s('#211914')} /><path d="M5 5h14" {...s('#211914', 2.4)} /></svg>,
  collections: <svg viewBox="0 0 24 24"><path d="M12 3 2 8l10 5 10-5zM2 13l10 5 10-5" {...s(tab, 1.6)} strokeLinejoin="round" /></svg>,
  bundles: <svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="12" rx="2" {...s(tab, 1.6)} /><path d="M8 8V5h8v3" {...s(tab, 1.6)} /></svg>,
  gifting: <svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="10" rx="1.5" {...s(tab, 1.6)} /><rect x="3" y="7" width="18" height="4" rx="1" {...s(tab, 1.6)} /><path d="M12 7v13M12 7c-2-4-7-4-5-1M12 7c2-4 7-4 5-1" {...s(tab, 1.6)} /></svg>,
  store: <svg viewBox="0 0 24 24"><path d="M4 9 6 4h12l2 5M4 9h16v2a3 3 0 0 1-5.3 0 3 3 0 0 1-5.4 0A3 3 0 0 1 4 11zM5 13v7h14v-7" {...s(tab, 1.6)} strokeLinejoin="round" /></svg>,
};
