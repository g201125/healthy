import Header from '../header/header'
import Footer from '../footer/footer'

const Wrapper = ({ children }) => {
	return (
		<div className={`flex flex-col text-foreground bg-background min-h-svh`}>
			<Header />
			<main className={`flex-1`}>{children}</main>
			<Footer />
		</div>
	)
}

export default Wrapper
