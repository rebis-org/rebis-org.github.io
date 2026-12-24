import { type Locale, translate } from "./i18n";
import { mail } from "./link";
import type { Citation, CitationPart } from "./site";

export type PolicyBlock =
	| Readonly<{ kind: "paragraph"; value: string }>
	| Readonly<{ kind: "citation"; parts: Citation }>;

export type PolicySection = Readonly<{
	title: string;
	blocks: readonly PolicyBlock[];
}>;

const dates: Record<Locale, string> = {
	"en-us": "December 24, 2026",
	"zh-cn": "2026年12月24日",
};

export const privacyDate = (locale: Locale): string => dates[locale];

const paragraph = (value: string): PolicyBlock => ({
	kind: "paragraph",
	value,
});

const section = (
	title: string,
	...blocks: readonly PolicyBlock[]
): PolicySection => ({ title, blocks });

const en: readonly PolicySection[] = [
	section(
		"Applicability",
		paragraph(
			"This Policy applies to the websites operated by the Organization at rebis.cn, its subdomains and rebis-org.github.io (the \"Service\"). Under Regulation (EU) 2016/679 (GDPR) Art. 4 (7), the Organization is the controller of Personal Data processed through the Service.",
		),
		paragraph(
			"The Service is a web page delivered to the browser in accordance with its stored state.",
		),
	),
	section(
		"Definitions",
		paragraph(
			"\"Personal Data\" means the information provided for in GDPR Art. 4 (1), Article 4 of the 中华人民共和国个人信息保护法 (the \"个人信息保护法\") or § 1798.140 (v) of the California Consumer Privacy Act of 2018 (the \"CCPA\"), each as amended from time to time, and the PII provided for in ISO/IEC 29100:2024.",
		),
		paragraph("\"Cookie\" means a file as provided for in RFC 6265."),
		paragraph(
			"\"Local Storage\" means Web Storage as provided for in the WHATWG HTML standard.",
		),
		paragraph(
			"\"Request Metadata\" means the source IP address, the header fields as provided for in RFC 9110, the request URL and the timestamp of an HTTP request.",
		),
		paragraph(
			"The headings of this Policy are provided for convenience of reference.",
		),
	),
	section(
		"Data Processing",
		paragraph(
			"The Organization does not collect Personal Data from visitors (\"collect\" within the meaning of CCPA § 1798.140 (f)); the Request Metadata described below falls outside that limitation.",
		),
		paragraph(
			"Cloudflare and GitHub Pages, the hosting and content-delivery providers (the \"Providers\"), process Request Metadata on behalf of the Organization for the purposes of distributing content, preventing abuse and ensuring availability. The Providers generate and retain such records in accordance with their policies and for the periods configured by them; the Organization's access to such records shall be limited to the extent necessary for aggregate statistics or the investigation of abuse.",
		),
		paragraph(
			"The Organization processes Request Metadata on the basis of its legitimate interest in the security and availability of the Service, pursuant to GDPR Art. 6 Para. 1 (f). The Organization does not carry out automated decision-making within the meaning of GDPR Art. 22. The Organization does not engage in targeted advertising.",
		),
	),
	section(
		"Cookies and Local Storage",
		paragraph(
			"The Service does not set unnecessary Cookies. Cookies set by the Providers for the purpose of distinguishing human visits from automated traffic fall outside the scope of that restriction.",
		),
		paragraph(
			"The data stored by the Service in the visitor's browser shall be limited to the theme preference contained in the \"theme\" key of Local Storage. Such data is written upon the visitor's use of the theme toggle and deleted upon the visitor's clearing of site data.",
		),
	),
	section(
		"Disclosure",
		paragraph(
			"The Organization does not sell or share Personal Data (\"sell\" and \"share\" within the meaning of CCPA § 1798.140 (ad) and (ah)), and does not disclose Personal Data for marketing or advertising purposes. The Providers process data as processors for the purpose of operating the Service.",
		),
		paragraph(
			"Pursuant to applicable law or the requirements of legal process, the Organization may disclose data, to the extent necessary.",
		),
		paragraph(
			"The pages of the Service contain external links; such links are governed by the privacy policy of the destination website.",
		),
	),
	section(
		"Security",
		paragraph(
			"The Service is provided over HTTPS using TLS 1.2 or later, as provided for in RFC 5246 and RFC 8446, and in accordance with W3C CSP Level 3.",
		),
	),
	section(
		"International Transfers",
		paragraph(
			"The Providers operate global networks; accordingly, Request Metadata may be processed outside the visitor's jurisdiction. Where required by applicable law or the requirements of legal process, such transfers shall be made pursuant to the SCCs set out in Commission Implementing Decision (EU) 2021/914, the IDTA Addendum or Article 38 of the 个人信息保护法.",
		),
	),
	section(
		"Rights of Visitors",
		paragraph(
			"The rights of a visitor depend on the visitor's jurisdiction, for example: GDPR Arts. 15–21 and Art. 77; CCPA § 1798.100–1798.125; Articles 44 to 50 of the 个人信息保护法.",
		),
		paragraph(
			"The Organization shall respond within the period provided for by applicable law or required by legal process, for example: GDPR Arts. 12 (3); CCPA § 1798.130.",
		),
		paragraph(
			"Nothing in this Policy excludes or limits any right of a visitor under applicable law or the requirements of legal process.",
		),
	),
	section(
		"Children",
		paragraph(
			"The Service is not directed to children. Should the Organization learn that a person below the age of digital consent in the relevant jurisdiction has provided Personal Data, the Organization shall delete such data without delay.",
		),
	),
	section(
		"Amendments",
		paragraph(
			"The Organization may revise this Policy from time to time. The version published on this page shall prevail over any cached copy.",
		),
		paragraph("This Policy shall take effect on the date of publication."),
	),
];

const zh: readonly PolicySection[] = [
	section(
		"适用",
		paragraph(
			"本政策适用本组织在 rebis.cn 及其子域名、rebis-org.github.io 上运营的网站（以下简称“本服务”）。根据 Regulation (EU) 2016/679 (GDPR) Art. 4 (7) 的规定，本组织是本服务所处理个人数据的控管人。",
		),
		paragraph(
			"本服务是根据其存储的状态交付浏览器的网页。",
		),
	),
	section(
		"定义",
		paragraph(
			"“个人数据”系指 GDPR Art. 4 (1)、《中华人民共和国个人信息保护法》（以下简称《个人信息保护法》）第四条或 California Consumer Privacy Act of 2018 (CCPA) § 1798.140 (v) 规定（及其不时修订的版本）的信息与 ISO/IEC 29100:2024 规定的 PII。",
		),
		paragraph(
			"“Cookie”系指 RFC 6265 规定的文件。",
		),
		paragraph("“本地存储”系指 WHATWG HTML 规定的 Web Storage。"),
		paragraph(
			"“请求元数据”系指 HTTP 请求的来源 IP 地址、RFC 9110 规定的头字段、请求 URL 与时间戳。",
		),
		paragraph("本政策的标题系为查阅便利。"),
	),
	section(
		"数据处理",
		paragraph(
			"本组织不收集访客的个人数据（“收集”根据 CCPA § 1798.140 (f) 的规定）；下文所述的请求元数据，不在该限。",
		),
		paragraph(
			"托管与内容分发服务商 Cloudflare 与 GitHub Pages（以下简称“服务商”）受本组织委托，处理请求元数据，以分发内容、防止滥用并保障 availability。该服务商根据其政策生成并保存该记录，保存期限由其配置而定；本组织查阅该记录以汇总统计或调查滥用所需范围为限。",
		),
		paragraph(
			"本组织为保障服务安全与 availability 的正当利益，根据 GDPR Art. 6 Para. 1 (f) 的规定，处理请求元数据。本组织不对访客进行 GDPR Art. 22 规定的自动决策。本组织不投放定向广告。",
		),
	),
	section(
		"Cookie 及本地存储",
		paragraph(
			"本服务不设立不必要 Cookie。服务商为区分人工访问与自动流量而设立的 Cookie，不在该限。",
		),
		paragraph(
			"本服务在访客浏览器中保存的数据以本地存储“theme”键中的主题偏好为限。访客使用主题切换时，该数据被写入；访客清除站点数据时，该数据被删除。",
		),
	),
	section(
		"披露",
		paragraph(
			"本组织不出售、不共享个人数据（“出售”与“共享”根据 CCPA § 1798.140 (ad) 与 (ah) 的规定），且不为营销或广告的目的披露个人数据。服务商以受托人的身份，为运营本服务的目的处理数据。",
		),
		paragraph(
			"根据适用法的规定或程序的要求，本组织可以披露数据，并以必要范围为限。",
		),
		paragraph(
			"本服务页面含外部链接；该链接适用目标网站的隐私政策。",
		),
	),
	section(
		"安全",
		paragraph(
			"本服务经 HTTPS 及 RFC 5246 与 RFC 8446 规定的 TLS 1.2 及以上版本提供，根据 W3C CSP Level 3。",
		),
	),
	section(
		"跨境传输",
		paragraph(
			"服务商运营全球网络，请求元数据可以在访客所在司法管辖区以外处理。根据适用法的规定或程序的要求，该传输根据 Commission Implementing Decision (EU) 2021/914 的 SCCs、IDTA Addendum 或《个人信息保护法》第三十八条的规定进行。",
		),
	),
	section(
		"访客权利",
		paragraph(
      "访客所具有的权利，视其所在司法管辖区而定。例如：GDPR Arts. 15–21 与 Art. 77；CCPA § 1798.100–1798.125；《个人信息保护法》第四十四至五十条。",
		),
		paragraph(
			"本组织应当在适用法规定或程序要求的期限内答复，例如：GDPR Arts. 12 (3)；CCPA § 1798.130。",
		),
		paragraph("本政策不排除、不限制访客根据适用法规定或程序要求的权利。"),
	),
	section(
		"儿童",
		paragraph(
			"本服务不以儿童为对象。如悉所在司法管辖区不满数字同意年龄的人员已经提供的个人数据，本组织应当不迟延地删除。",
		),
	),
	section(
		"变更",
		paragraph(
			"本组织可以不时修订本政策。以本页面公布的版本而不是缓存副本为准。",
		),
		paragraph(
			"自公布日起，本政策具有效力。",
		),
	),
];

const contactTitle: Record<Locale, string> = {
	"en-us": "Contact",
	"zh-cn": "联系方式",
};

const channel = (
	locale: Locale,
	email: string | null | undefined,
): CitationPart =>
	email
		? {
				kind: "link",
				label: translate(locale, "privacy.contact.link"),
				href: mail(email),
			}
		: { kind: "text", value: translate(locale, "privacy.contact.link") };

const contact = (
	locale: Locale,
	email: string | null | undefined,
): PolicySection =>
	section(contactTitle[locale], {
		kind: "citation",
		parts: [
			{ kind: "text", value: translate(locale, "privacy.contact.before") },
			channel(locale, email),
			{ kind: "text", value: translate(locale, "privacy.contact.after") },
		],
	});

const catalog: Record<Locale, readonly PolicySection[]> = {
	"en-us": en,
	"zh-cn": zh,
};

export const privacy = (
	locale: Locale,
	email: string | null | undefined,
): readonly PolicySection[] => [...catalog[locale], contact(locale, email)];
