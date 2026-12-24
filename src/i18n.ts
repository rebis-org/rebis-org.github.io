const tuple = <const Values extends readonly string[]>(
	...values: Values
): Values => values;

export const locales = tuple("en-us", "zh-cn");
export type Locale = (typeof locales)[number];

const en = {
	"nav.home": "Home",
	"nav.about": "About",
	"nav.projects": "Projects",
	"nav.blog": "Blog",
	"nav.privacy": "Privacy",
	"nav.status": "Status",
	"header.about": "Γνῶθι σεαυτόν",
	"header.about.citation": "Delphic maxim",
	"header.projects": "Talk is cheap. Show me the code.",
	"header.projects.author": "Linus Torvalds",
	"header.blog": "Colorless green ideas sleep furiously.",
	"header.blog.author": "Chomsky, Noam. ",
	"header.blog.title": "Syntactic Structures",
	"header.blog.publisher": ". Mouton, 1957.",
	"header.privacy":
		"How this Service processes Personal Data and the rights of visitors.",
	"section.name": "Name",
	"section.members": "Members",
	"section.support": "Funding",
	"section.connect": "Connect",
	"donate.lead": "This organization welcomes sponsorships and donations.",
	"donate.sponsor.before": "For sponsorships, please contact us by ",
	"donate.sponsor.link": "email",
	"donate.sponsor.after": ".",
	"donate.donate.before": "For donations, please use ",
	"donate.donate.link": "Liberapay",
	"donate.donate.after": ".",
	"project.language": "Language",
	"project.license": "License",
	"project.forks": "Forks",
	"project.stars": "Stars",
	"project.issues": "Issues",
	"project.pullRequests": "Pull requests",
	"project.updated": "Updated",
	"toc.title": "Contents",
	"privacy.updated": "Updated",
	"privacy.contact.before":
		"Questions or requests concerning Personal Data may be addressed to the Organization by ",
	"privacy.contact.link": "email",
	"privacy.contact.after": ".",
	"post.sealed": "Password-protected post.",
	"accessibility.skipToMain": "Skip to main content",
	"accessibility.switchToLight": "Switch to light mode",
	"accessibility.switchToDark": "Switch to dark mode",
	"error.404.title": "404",
	"error.404.subtitle": "Not Found",
	"error.404.message": "The requested resource does not exist at this URI.",
	"error.500.title": "500",
	"error.500.subtitle": "Internal Server Error",
	"error.500.message":
		"The server encountered an unexpected condition that prevented it from fulfilling the request.",
	"error.home": "Back to home",
};

export type TranslationKey = keyof typeof en;
type Dictionary = Record<TranslationKey, string>;

const zh = {
	"nav.home": "首页",
	"nav.about": "关于",
	"nav.projects": "项目",
	"nav.blog": "文章",
	"nav.privacy": "隐私",
	"nav.status": "状态",
	"header.about": "Γνῶθι σεαυτόν",
	"header.about.citation": "Delphi劝言",
	"header.projects": "Talk is cheap. Show me the code.",
	"header.projects.author": "Linus Torvalds",
	"header.blog": "Colorless green ideas sleep furiously.",
	"header.blog.author": "Chomsky, Noam. ",
	"header.blog.title": "Syntactic Structures",
	"header.blog.publisher": ". Mouton, 1957.",
	"header.privacy": "本服务如何处理个人数据与访客具有的权利。",
	"section.name": "名称",
	"section.members": "成员",
	"section.support": "资助",
	"section.connect": "联系",
	"donate.lead": "本组织向受各界赞助与捐赠。",
	"donate.sponsor.before": "如蒙赞助，请以",
	"donate.sponsor.link": "电邮",
	"donate.sponsor.after": "赐洽。",
	"donate.donate.before": "如蒙捐赠，请以",
	"donate.donate.link": "Liberapay",
	"donate.donate.after": "赐办。",
	"project.language": "语言",
	"project.license": "许可证",
	"project.forks": "分支",
	"project.stars": "星标",
	"project.issues": "议题",
	"project.pullRequests": "拉取请求",
	"project.updated": "更新",
	"toc.title": "目录",
	"privacy.updated": "更新",
	"privacy.contact.before": "如疑义或请求个人数据，请以",
	"privacy.contact.link": "电邮",
	"privacy.contact.after": "联系。",
	"post.sealed": "需要密码访问的文章。",
	"accessibility.skipToMain": "跳转至主要内容",
	"accessibility.switchToLight": "切换至浅色模式",
	"accessibility.switchToDark": "切换至深色模式",
	"error.404.title": "404",
	"error.404.subtitle": "未找到",
	"error.404.message": "您所请求的资源在该 URI 之下不存在。",
	"error.500.title": "500",
	"error.500.subtitle": "服务器内部错误",
	"error.500.message": "服务器偶遇意外状况，未完成您的请求。",
	"error.home": "返回首页",
} satisfies Dictionary;

const catalog: Record<Locale, Dictionary> = { "en-us": en, "zh-cn": zh };

const memo = <K, V>(make: (key: K) => V): ((key: K) => V) => {
	const cache = new Map<K, V>();
	return (key) => {
		const hit = cache.get(key);
		if (hit !== undefined) {
			return hit;
		}
		const value = make(key);
		cache.set(key, value);
		return value;
	};
};

export const localeTag = memo(
	(locale: Locale): string => new Intl.Locale(locale).baseName,
);

export const translate = (locale: Locale, key: TranslationKey): string =>
	catalog[locale][key];

const localePattern = new RegExp(`^/(?:${locales.join("|")})(?=/|$)`, "u");

export const sniffLocale = (pathname: string): Locale | undefined =>
	localePattern.test(pathname) ? (pathname.split("/")[1] as Locale) : undefined;

export const stripLocale = (pathname: string): string =>
	pathname.replace(localePattern, "") || "/";

export const pickLocale = (languages: readonly string[]): Locale =>
	languages.some((value) => /^zh-(?<prefix>cn|hans)(?:-|$)/iu.test(value))
		? "zh-cn"
		: "en-us";

const dateFormat = memo(
	(locale: Locale): Intl.DateTimeFormat =>
		new Intl.DateTimeFormat(localeTag(locale), { dateStyle: "medium" }),
);
const numberFormat = memo(
	(locale: Locale): Intl.NumberFormat =>
		new Intl.NumberFormat(localeTag(locale)),
);

export const formatDate = (locale: Locale, value: Date | string): string =>
	dateFormat(locale).format(new Date(value));

export const formatNumber = (locale: Locale, value: number): string =>
	numberFormat(locale).format(value);
