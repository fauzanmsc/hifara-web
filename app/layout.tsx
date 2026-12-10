import type {Metadata} from 'next';import './style.css';
export const metadata:Metadata={title:{default:'HIFARA | Rental & perjalanan',template:'%s | HIFARA'},description:'Layanan transportasi HIFARA, PT. Hilya Fatiyah Rachmat. Reservasi perjalanan dan kelola rental secara online.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}</body></html>}
