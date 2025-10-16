"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export default function TorisawaSalon() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
      setTimeout(() => {
        setShowContent(true)
      }, 800)
    }, 2000)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const elements = document.querySelectorAll(".scroll-fade-in")
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.8) {
          element.classList.add("visible")
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(timer)
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#727171] text-white">
      {/* Loading Screen */}
      <div 
        className={`fixed inset-0 z-[9999] bg-[#727171] flex items-center justify-center ${
          isLoaded ? 'loading-fade-out' : 'opacity-100'
        }`}
      >
        <div className="text-center">
          <div className="text-6xl font-serif text-white opacity-65 mb-4 animate-pulse">m3 eyelash room</div>
          <div className="text-sm text-white/80 tracking-widest">EYELASH</div>
        </div>
      </div>

      {/* Main Content */}
      <div 
        className={`${
          showContent ? 'fade-in-scale' : 'opacity-0'
        }`}
      >
        <header
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled ? "bg-[#727171]/95 backdrop-blur-sm" : "bg-transparent"
          }`}
        >
          <div className="container mx-auto px-10 py-6">
            <div className="flex items-center justify-between">
              <div className="text-4xl font-serif text-white tracking-wide">m3 eyelash room</div>

              <nav className="hidden md:flex items-center space-x-8">
                <button
                  onClick={() => scrollToSection("concept")}
                  className="text-white hover:text-white/80 transition-colors font-serif text-lg relative group hover:cursor-pointer"
                >
                  Concept
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-500 group-hover:w-full"></span>
                </button>
                <button
                  onClick={() => scrollToSection("features")}
                  className="text-white hover:text-white/80 transition-colors font-serif text-lg relative group hover:cursor-pointer"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection("menu")}
                  className="text-white hover:text-white/80 transition-colors font-serif text-lg relative group hover:cursor-pointer"
                >
                  Menu
                </button>
                <button
                  onClick={() => scrollToSection("staff")}
                  className="text-white hover:text-white/80 transition-colors font-serif text-lg relative group hover:cursor-pointer"
                >
                  Staff
                </button>
                <button
                  onClick={() => scrollToSection("access")}
                  className="text-white hover:text-white/80 transition-colors font-serif text-lg relative group hover:cursor-pointer"
                >
                  Access
                </button>
              </nav>

              <div className="hidden md:block">
                <button className="reserve-button px-6 py-3 text-white font-serif hover:cursor-pointer">
                  <span className="block text-lg">Reserve</span>
                  <span className="block text-xs">ご予約はこちら</span>
                </button>
              </div>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 hover:cursor-pointer">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {isMenuOpen && (
              <nav className="md:hidden mt-4 pb-4 border-t border-white/20">
                <div className="flex flex-col space-y-4 pt-4">
                  <button
                    onClick={() => scrollToSection("concept")}
                    className="text-left text-white hover:text-white/80 transition-colors font-serif text-xl hover:cursor-pointer"
                  >
                    Concept
                  </button>
                  <button
                    onClick={() => scrollToSection("features")}
                    className="text-left text-white hover:text-white/80 transition-colors font-serif text-xl hover:cursor-pointer"
                  >
                    Features
                  </button>
                  <button
                    onClick={() => scrollToSection("menu")}
                    className="text-left text-white hover:text-white/80 transition-colors font-serif text-xl hover:cursor-pointer"
                  >
                    Menu
                  </button>
                  <button
                    onClick={() => scrollToSection("staff")}
                    className="text-left text-white hover:text-white/80 transition-colors font-serif text-xl hover:cursor-pointer"
                  >
                    Staff
                  </button>
                  <button
                    onClick={() => scrollToSection("access")}
                    className="text-left text-white hover:text-white/80 transition-colors font-serif text-xl hover:cursor-pointer"
                  >
                    Access
                  </button>
                </div>
              </nav>
            )}
          </div>
        </header>

        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 w-5/6 h-2/3 mx-auto my-auto bg-cover bg-center bg-no-repeat grayscale-[50%] opacity-75"
            style={{
              backgroundImage: `url('/modern-elegant-hair-salon-interior-with-styling-ch.png')`,
            }}
          ></div>
        </section>

        <section id="concept" className="py-20 flex items-center justify-center">
          <div className="container mx-auto px-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img
                  src="/elegant-hair-salon-concept-image-with-natural-ligh.png"
                  alt="m3 eyelash room Concept"
                  className="w-full h-auto grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                />
                <div className="absolute top-0 right-0 w-6 h-full bg-white"></div>
              </div>
              <div className="relative">
                <div className="mb-8">
                  <div className="w-8 h-9 border-t-2 border-white pt-1 text-center mb-4">
                    <div className="text-xs text-white">01</div>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Concept</h2>
                </div>
                <div className="space-y-6 text-white text-sm leading-8 tracking-wider pl-0 md:pl-8">
                  <p>
                    私たちにできることは、常に美を追求し、
                    <br />
                    お客様の美しく在りたいという願いを叶えること。
                  </p>
                  <p>
                    一人一人の瞳の魅力を最大限に引き出し、
                    <br />
                    自然で美しいまつ毛を創り上げます。
                  </p>
                  <p>
                    スタッフ一人一人が真剣に美に向き合い、
                    <br />
                    最高の技術・知識でまつ毛の美しさを提供します。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-32 relative">
          <div className="container mx-auto px-10 max-w-6xl">
            <div className="absolute left-10 top-0">
              <div className="w-8 h-9 border-t-2 border-white pt-1 text-center">
                <div className="text-xs text-white">02</div>
              </div>
              <h2 className="text-6xl font-serif text-white mt-12">Features</h2>
            </div>

            <div className="columns-1 md:columns-2 gap-8 md:gap-20 mt-60 space-y-8">
              <div className="break-inside-avoid mb-16 md:mb-32 relative">
                <div className="font-serif text-4xl text-white absolute -right-6 top-0 origin-left transform translate-x-full rotate-90 whitespace-nowrap">
                  Space
                </div>
                <div className="w-4/5">
                  <img
                    src="/private-salon-space-with-comfortable-seating.png"
                    alt="プライベート空間"
                    className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                  />
                </div>
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full md:w-4/5 max-w-96 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-1"></div>
                  <h3 className="text-white font-bold text-base mb-3 tracking-wider">プライベート空間</h3>
                  <p className="text-white text-sm leading-7 tracking-wider">
                    完全個室でのプライベートな空間で、リラックスしながら施術をお受けいただけます。照明を落とした落ち着いた空間で、思わず眠ってしまいそうな癒やしのひとときをお過ごしください。
                  </p>
                </div>
              </div>

              <div className="break-inside-avoid mb-16 md:mb-32 relative">
                <div className="font-serif text-4xl text-white absolute -right-6 top-0 origin-left transform translate-x-full rotate-90 whitespace-nowrap">
                  Treatment
                </div>
                <div className="w-4/5">
                  <img
                    src="/premium-hair-treatment-products-and-spa.png"
                    alt="プレミアムトリートメント"
                    className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                  />
                </div>
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full md:w-4/5 max-w-96 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-2"></div>
                  <h3 className="text-white font-bold text-base mb-3 tracking-wider">まつ毛ケア</h3>
                  <p className="text-white text-sm leading-7 tracking-wider">
                    お客様のまつ毛の状態に合わせたオーダーメイドケア。まつ毛に優しい高品質な美容液とトリートメントで、健康で美しいまつ毛を育てます。
                  </p>
                </div>
              </div>

              <div className="break-inside-avoid mb-16 md:mb-32 relative">
                <div className="font-serif text-4xl text-white absolute -right-6 top-0 origin-left transform translate-x-full rotate-90 whitespace-nowrap">
                  Technic
                </div>
                <div className="w-4/5">
                  <img
                    src="/professional-hair-cutting-and-styling-technique.png"
                    alt="高度な技術"
                    className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                  />
                </div>
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full md:w-4/5 max-w-96 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-3"></div>
                  <h3 className="text-white font-bold text-base mb-3 tracking-wider">技術</h3>
                  <p className="text-white text-sm leading-7 tracking-wider">
                    自然で美しい仕上がりを追求したマツエク技術、目元の形に合わせたデザイン提案など、時間が経っても美しく保てる高い技術力にこだわっています。
                  </p>
                </div>
              </div>

              <div className="break-inside-avoid mb-16 md:mb-32 relative">
                <div className="font-serif text-4xl text-white absolute -right-6 top-0 origin-left transform translate-x-full rotate-90 whitespace-nowrap">
                  Facility
                </div>
                <div className="w-4/5">
                  <img
                    src="/luxury-salon-facilities-and-equipment.png"
                    alt="充実した設備"
                    className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                  />
                </div>
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full md:w-4/5 max-w-96 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-4"></div>
                  <h3 className="text-white font-bold text-base mb-3 tracking-wider">充実した設備</h3>
                  <p className="text-white text-sm leading-7 tracking-wider">
                    フルフラットになるまるでベッドのような寝心地の施術台。専用のクッションにより、首や背中の負担も全くありません。まさに「夢心地」のお時間を過ごしていただけます。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-10">
            <div
              className="w-full h-[640px] bg-cover bg-center bg-no-repeat grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
              style={{
                backgroundImage: `url('/elegant-hair-salon-concept-image-with-natural-ligh.png')`,
              }}
            ></div>
          </div>
        </section>

        <section id="menu" className="py-32">
          <div className="container mx-auto px-10 max-w-4xl">
            <div className="text-center mb-16">
              <div className="w-8 h-9 border-t-2 border-white pt-1 text-center mx-auto">
                <div className="text-xs text-white">03</div>
              </div>
              <h2 className="text-6xl font-serif text-white mt-12 text-center">Menu</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-20 mt-16">
              <div className="mb-8">
                <h3 className="font-serif text-2xl text-white mb-4 pb-3 border-b border-white relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-white gradient-bar gradient-5"></div>
                  <span>Eyelash Extension</span>
                </h3>
                <div className="space-y-0 mt-4">
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">シングルラッシュ（100本）</span>
                    <span className="font-serif text-xl text-white pr-2">¥6,600</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">ボリュームラッシュ（120本）</span>
                    <span className="font-serif text-xl text-white pr-2">¥8,800</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">プレミアムラッシュ（140本）</span>
                    <span className="font-serif text-xl text-white pr-2">¥11,000</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-2xl text-white mb-4 pb-3 border-b border-white relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-white gradient-bar gradient-2"></div>
                  <span>Lash Lift</span>
                </h3>
                <div className="space-y-0 mt-4">
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">ラッシュリフト</span>
                    <span className="font-serif text-xl text-white pr-2">¥7,700</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">ラッシュリフト＋カラー</span>
                    <span className="font-serif text-xl text-white pr-2">¥9,900</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">ラッシュリフト＋ケラチン</span>
                    <span className="font-serif text-xl text-white pr-2">¥8,800</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-2xl text-white mb-4 pb-3 border-b border-white relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-white gradient-bar gradient-3"></div>
                  <span>Eyebrow</span>
                </h3>
                <div className="space-y-0 mt-4">
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">アイブロウワックス</span>
                    <span className="font-serif text-xl text-white pr-2">¥4,400</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">アイブロウティント</span>
                    <span className="font-serif text-xl text-white pr-2">¥3,300</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">眉毛パーマ</span>
                    <span className="font-serif text-xl text-white pr-2">¥5,500</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-2xl text-white mb-4 pb-3 border-b border-white relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-white gradient-bar gradient-4"></div>
                  <span>Maintenance</span>
                </h3>
                <div className="space-y-0 mt-4">
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">リペア（20本まで）</span>
                    <span className="font-serif text-xl text-white pr-2">¥2,200</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">リペア（40本まで）</span>
                    <span className="font-serif text-xl text-white pr-2">¥3,300</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">オフのみ</span>
                    <span className="font-serif text-xl text-white pr-2">¥1,100</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-2xl text-white mb-4 pb-3 border-b border-white relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-white gradient-bar gradient-5"></div>
                  <span>Care Menu</span>
                </h3>
                <div className="space-y-0 mt-4">
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">まつ毛トリートメント</span>
                    <span className="font-serif text-xl text-white pr-2">¥2,200</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">アイケアマッサージ</span>
                    <span className="font-serif text-xl text-white pr-2">¥3,300</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">美容液パック</span>
                    <span className="font-serif text-xl text-white pr-2">¥1,650</span>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-2xl text-white mb-4 pb-3 border-b border-white relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-white gradient-bar gradient-1"></div>
                  <span>Other Menu</span>
                </h3>
                <div className="space-y-0 mt-4">
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">カウンセリング</span>
                    <span className="font-serif text-xl text-white pr-2">無料</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">パッチテスト</span>
                    <span className="font-serif text-xl text-white pr-2">¥550</span>
                  </div>
                  <div className="flex justify-between py-0">
                    <span className="text-white text-sm pl-2">アフターケア指導</span>
                    <span className="font-serif text-xl text-white pr-2">無料</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="staff" className="py-32">
          <div className="container mx-auto px-10">
            <div className="text-center mb-16">
              <div className="w-8 h-9 border-t-2 border-white pt-1 text-center mx-auto">
                <div className="text-xs text-white">04</div>
              </div>
              <h2 className="text-6xl font-serif text-white mt-12 text-center">Staff</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-6xl mx-auto">
              <div className="relative">
                <img
                  src="/professional-hair-stylist-portrait-male.png"
                  alt="田中 太郎"
                  className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                />
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full max-w-80 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-1"></div>
                  <h3 className="text-white font-bold text-base mb-1">田中 太郎</h3>
                  <p className="text-white text-sm font-serif mb-4">Taro Tanaka</p>
                  <p className="text-white text-sm leading-7">
                    お客様の目元の魅力を最大限に引き出すデザインを一緒に考えていきましょう。一人一人の瞳に合った美しいまつ毛をご提案させていただきます。お客様の人生に、少しでも関わることができたら幸いです。
                  </p>
                </div>
              </div>

              <div className="relative">
                <img
                  src="/professional-hair-stylist-portrait-female.png"
                  alt="佐藤 花子"
                  className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                />
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full max-w-80 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-2"></div>
                  <h3 className="text-white font-bold text-base mb-1">佐藤 花子</h3>
                  <p className="text-white text-sm font-serif mb-4">Hanako Sato</p>
                  <p className="text-white text-sm leading-7">
                    目元のコンプレックスも捉え方を変えればチャームポイントに。もっと自分を好きになってもらえるまつ毛デザイン・技術を心がけています。美しいまつ毛を通して、日常をより楽しくしていきましょう。
                  </p>
                </div>
              </div>

              <div className="relative">
                <img
                  src="/professional-hair-stylist-portrait-young-male.png"
                  alt="鈴木 次郎"
                  className="w-full h-auto aspect-[3/4] object-cover grayscale-[50%] opacity-75 transition-all duration-1000 hover:grayscale-0 hover:opacity-100"
                />
                <div className="bg-[#727171] p-8 md:p-11 -mt-16 md:-mt-20 ml-auto w-full max-w-80 relative z-10">
                  <div className="w-full h-1 bg-white absolute top-0 left-0 gradient-bar gradient-3"></div>
                  <h3 className="text-white font-bold text-base mb-1">鈴木 次郎</h3>
                  <p className="text-white text-sm font-serif mb-4">Jiro Suzuki</p>
                  <p className="text-white text-sm leading-7">
                    お客様のライフスタイルや理想のイメージを一緒に考えながら、最大限に素敵なまつ毛デザインをご提案させていただきます。また、アイブロウやアイケアなどの資格も修得しております。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="access" className="py-32">
          <div className="container mx-auto px-10 max-w-7xl">
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-96 pr-0 md:pr-8 mb-8 md:mb-0">
                <div className="w-8 h-9 border-t-2 border-white pt-1 text-center">
                  <div className="text-xs text-white">05</div>
                </div>
                <h2 className="text-6xl font-serif text-white mt-12 mb-16">Access</h2>

                <div className="mb-16">
                  <p className="text-white text-base leading-7">
                    〒214-0014
                    <br />
                    神奈川県川崎市多摩区登戸2-11-15
                  </p>
                </div>

                <div className="space-y-14">
                  <div className="relative">
                    <div className="w-12 h-px bg-white absolute left-0 -top-5"></div>
                    <div className="flex">
                      <dt className="w-20 text-xl font-serif text-white mt-2">Open:</dt>
                      <dd className="flex-1 text-lg text-white leading-7 mt-2">
                        10:00 - 20:00
                        <br />
                        <span className="text-sm">最終受付：マツエク 18:30 / ラッシュリフト 18:00</span>
                      </dd>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="w-12 h-px bg-white absolute left-0 -top-5"></div>
                    <div className="flex">
                      <dt className="w-20 text-xl font-serif text-white mt-2">Close:</dt>
                      <dd className="flex-1 text-lg text-white leading-7 mt-2">
                        <span>月曜 / 第一、第三火曜</span>
                      </dd>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="w-12 h-px bg-white absolute left-0 -top-5"></div>
                    <div className="flex">
                      <dt className="w-20 text-xl font-serif text-white mt-2">Tel:</dt>
                      <dd className="flex-1 text-lg text-white leading-7 mt-2">044-911-8220</dd>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 max-w-4xl md:max-w-4xl">
                <div className="relative bg-gray-300 h-[560px]">
                  <img
                    src="/map-location-kawasaki-noborito-station-area.png"
                    alt="m3 eyelash room Location Map"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div className="relative -mt-8 mx-auto w-60 h-16 bg-[#727171]">
                  <div className="w-full h-px bg-gray-500 absolute left-0 bottom-0"></div>
                  <button className="w-full h-16 bg-[#727171] text-white font-serif text-lg leading-6 pt-5 hover:bg-white hover:text-[#727171] transition-colors hover:cursor-pointer">
                    <span>View on Google Map</span>
                    <div className="w-20 h-0.5 bg-white mx-auto mt-1 transition-all duration-500 hover:w-30"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-[#727171] text-white py-16">
          <div className="container mx-auto px-10 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-start space-y-8 md:space-y-0">
              <div className="text-4xl font-serif">m3 eyelash room</div>

              <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-20">
                <div>
                  <dt className="text-xl font-serif mb-4">Open:</dt>
                  <dd className="text-sm leading-6">
                    10:00 - 20:00
                    <br />
                    最終受付：マツエク 18:30 / ラッシュリフト 18:00
                  </dd>
                  <dt className="text-xl font-serif mb-2 mt-8">Close:</dt>
                  <dd className="text-sm leading-6">月曜 / 第一,第三火曜</dd>
                </div>

                <div>
                  <dt className="text-xl font-serif mb-4">Access:</dt>
                  <dd className="text-sm leading-6">
                    〒214-0014
                    <br />
                    神奈川県川崎市多摩区登戸2-11-15
                  </dd>
                  <dd className="mt-2">
                    <a href="#" className="text-sm underline hover:no-underline hover:cursor-pointer">
                      View on Google Map
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xl font-serif mb-4">Tel:</dt>
                  <dd className="text-sm leading-6">044-911-8220</dd>
                </div>
              </div>
            </div>

            <div className="text-center mt-16">
              <small className="text-xs tracking-wider">&copy; m3 eyelash room</small>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}