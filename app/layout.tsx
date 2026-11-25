import type{Metadata,Viewport}from"next";import"./globals.css";
export const metadata:Metadata={title:{default:"ShelfSignal - Find every part you own",template:"%s | ShelfSignal"},description:"Photo-first spare-parts inventory for independent repair shops.",manifest:"/manifest.webmanifest",icons:{icon:"/icon.svg",apple:"/icon.svg"}};
export const viewport:Viewport={themeColor:"#111a14",colorScheme:"light"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}