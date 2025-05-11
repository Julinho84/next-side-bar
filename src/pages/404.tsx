import Link from 'next/link';
import { useRouter } from 'next/router';
import { MonitorX } from "lucide-react"

export default function Custom404() {
    const router = useRouter();
    const handleClick = (url:string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        router.push(url)
      }
    const pageIndex = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/index.html': '/#'}`;
  return (
    <div className="flex flex-col gap-3 bg-background text-foreground text-center h-screen w-screen justify-center items-center">
      <h1 className='font-semibold text-pretty text-background-500'>404 - Pagina no encontrada</h1>
      <p className='mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8'> Perdón la pagina que estas buscando no existe</p>
      <MonitorX className="text-foreground" size={48} />
      <Link className={`rounded-md bg-indigo-600 
             px-3.5 py-2.5 text-sm 
             font-semibold
             text-background shadow-xs 
             hover:bg-indigo-500 
             focus-visible:outline-2 
             focus-visible:outline-offset-2 
             focus-visible:outline-indigo-600`}
            href={`#`} 
            onClick={handleClick(`${pageIndex}`)}>
        Regresar al inicio del sitio
      </Link>
    </div>
  );
}