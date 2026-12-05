import { FaXTwitter } from 'react-icons/fa6';

function Footer() {
	return (
		<footer className="border-t border-[#f2bcb4]/10 bg-[#090706] text-[#a99495]">
			<div className="mx-auto flex min-h-[66px] w-[min(1190px,calc(100%-32px))] items-center gap-[15px] font-mono text-[9px] min-[761px]:w-[min(1190px,calc(100%-48px))] max-[480px]:min-h-[58px] max-[480px]:gap-2.5 max-[480px]:text-[8px]">
				<a className="font-medium text-[#f2e4e2] no-underline transition-colors hover:text-accent-red" href="#top">Shizuka Bot</a>
				<span className="text-accent-red" aria-hidden="true">/</span>
				<a className="no-underline transition-colors hover:text-accent-red" href="#faq">FAQ</a>
				<a className="inline-flex items-center gap-1.5 no-underline transition-colors hover:text-accent-red" href="https://x.com/shizuka_ai_bot" target="_blank" rel="noopener noreferrer">
					<FaXTwitter className="size-[13px]" aria-hidden="true" /> X
				</a>
				<span className="ml-auto text-[8px] text-[#6f5d61] max-[480px]:text-[7px]">© {new Date().getFullYear()} Shizuka Bot</span>
			</div>
		</footer>
	);
}

export default Footer;
