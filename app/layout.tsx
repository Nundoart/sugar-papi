import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./help-agent.css";
import HelpAgent from "./help-agent";
import AnalyticsTracker from "./analytics";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://sugar-papi-mu.vercel.app";
const description =
  "One at a Time is a focused dating app where members have one active match at a time—so every connection gets a real chance.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "One at a Time | Dating with Focus", template: "%s | One at a Time" },
  description,
  applicationName: "One at a Time",
  keywords: ["One at a Time", "focused dating", "intentional dating", "one active match", "meaningful connections"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: siteUrl, siteName: "One at a Time", title: "One at a Time | Dating with Focus", description, locale: "en_US" },
  twitter: { card: "summary", title: "One at a Time | Dating with Focus", description },
  category: "dating",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "dark", themeColor: "#09090b" };

const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "One at a Time", url: siteUrl, description, inLanguage: "en-US" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><div dangerouslySetInnerHTML={{__html:"<site-content-finder></site-content-finder>"}}/><script dangerouslySetInnerHTML={{__html:"(function mountEditionFinder(label,selector){\n if(customElements.get('site-content-finder'))return;\n class ContentFinder extends HTMLElement{\n connectedCallback(){\n if(this.shadowRoot)return;\n const root=this.attachShadow({mode:'open'});\n root.innerHTML='<style>:host{display:block;color:#172126;background:#f6f7f6;border-bottom:1px solid #c8cfcc;font:500 15px/1.45 system-ui;text-align:left}details{max-width:78rem;margin:auto;padding:0 1rem}summary{width:fit-content;padding:.55rem 0;cursor:pointer;font-weight:650}input{box-sizing:border-box;width:100%;font:inherit;padding:.65rem;border:1px solid #798582;border-radius:4px;color:#172126;background:white}ul{list-style:none;padding:0;margin:.5rem 0 1rem;max-height:17rem;overflow:auto}li button{border:0;border-bottom:1px solid #d6ddda;background:transparent;color:#172126;display:block;text-align:left;font:inherit;width:100%;padding:.6rem;cursor:pointer}button:hover,button:focus-visible{background:#e3ebe7}</style><details><summary></summary><input type=\"search\" aria-label=\"Filter this page\" placeholder=\"Type to filter this page\"><ul></ul><p role=\"status\"></p></details>';\n const details=root.querySelector('details'),input=root.querySelector('input'),list=root.querySelector('ul'),status=root.querySelector('p');\n root.querySelector('summary').textContent=label;\n const render=()=>{list.replaceChildren();const seen=new Set();let count=0;const query=input.value.trim().toLowerCase();for(const item of document.querySelectorAll(selector)){if(!item.getClientRects().length)continue;const title=(item.innerText||'').trim().replace(/\\s+/g,' ');if(!title||seen.has(title)||!title.toLowerCase().includes(query))continue;seen.add(title);count++;if(count>80)continue;const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.textContent=title;button.onclick=()=>{details.open=false;item.setAttribute('tabindex','-1');item.focus({preventScroll:true});item.scrollIntoView({block:'center'})};li.append(button);list.append(li)}status.textContent=count?(count>80?'Showing the first 80 of '+count+' matches.':count+' matching items.'):'No matches on this page.'};\n details.ontoggle=()=>{if(details.open){input.value='';render();input.focus()}};input.oninput=render;\n }}\n customElements.define('site-content-finder',ContentFinder);\n})(\"Explore matching and membership\",\"main h2,main h3,main nav a\")"}}/>
        <AnalyticsTracker />
        {children}
        <HelpAgent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </body>
    </html>
  );
}
