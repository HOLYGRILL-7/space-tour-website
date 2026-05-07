import Image from "next/image";

export default function Home() {
    return (
        <div className="container bg-dark max-w-full">
            <h1>Welcome to the Space Travel App</h1>

            <section id="numbered-title-section" className="">
                <div className="flex space-x-4 m-5">
                    <div>
                        <div className="border border-gray-200 p-5 h-1/2 w-full flex items-center">
                            <div className="ff-sans-cond fs-500 space-x-7 ">
                                <span className="text-mist-700 font-semibold">0 1</span>
                                <span className="letter-spacing-1">PICK YOUR DESTINATION</span>
                            </div>{" "}
                        </div>
                        <span>
                            <p>RGB</p>
                        </span>
                        <span>
                            <p>HSL</p>
                        </span>
                    </div>
                    <div>
                        <div className="border bg-accent border-gray-200 p-5 h-1/2 w-full flex items-center">
                            <div className="ff-sans-cond fs-500 space-x-7 ">
                                <span className="text-mist-700 font-semibold">0 1</span>
                                <span className="letter-spacing-1">MEET YOUR CREW</span>
                            </div>{" "}
                        </div>
                        <span>
                            <p>RGB</p>
                        </span>
                        <span>
                            <p>HSL</p>
                        </span>
                    </div>
                    <div>
                        <div className="border bg-white border-gray-200 p-5 h-1/2 w-full flex items-center">
                            <div className="ff-sans-cond fs-500 space-x-7 ">
                                <span className="text-mist-700 font-semibold">0 1</span>
                                <span className="letter-spacing-1">SPACE LAUNCH 101</span>
                            </div>{" "}
                        </div>
                        <span>
                            <p>RGB</p>
                        </span>
                        <span>
                            <p>HSL</p>
                        </span>
                    </div>
                </div>
            </section>

            <section id="typography" className="grid grid-cols-2">
                {/* the 'flow' and the '--flow-space-[]' thingy can be done with space-y-[], just following a tutorial */}
                <div className="flow planets space-y-7 text-accent" style={{ '--flow-space': '4rem' } as React.CSSProperties}>
                    <div className="">
                        <p className="py-2">Heading 1- Bellefair Regular - 150px</p>
                        <p className="text-white fs-900 uppercase ff-serif">Earth</p>
                    </div>
                    <div className="">
                        <p className="py-2">Heading 2- Bellefair Regular 100px</p>
                        <p className="text-white fs-800 uppercase ff-serif">Venus</p>
                    </div>
                    <div className="">
                        <p className="py-2">Heading 3- Bellefair Regular 56px</p>
                        <p className="text-white fs-700 uppercase ff-serif"> Jupiter & Saturn</p>
                    </div>
                    <div className="">
                        <p className="py-2">Heading 4- Bellefair Regular 32px</p>
                        <p className="text-white fs-600 uppercase ff-serif"> Uranus, Neptune, & Pluto</p>
                    </div>
                    <div className="">
                        <p className="py-2">Heading 5- Barlow Condensed Regular - 26px 75 Character Space</p>
                        <p className="text-accent fs-500 ff-sans-cond letter-spacing-1">
                            So, you want to travel to space?
                        </p>
                    </div>
                </div>
                <div className="info flow space-y-5" style={{ '--flow-space': '4rem' } as React.CSSProperties}>
                    <div className="">
                        <p className="text-accent py-2">Subheading 1 - Bellefair Regular - 26px</p>
                        <span className="ff-serif ">384,400 KM</span>
                    </div>
                    <div className="">
                        <p className="text-accent py-2">
                            Subheading 1 - Barlow Condensed Regular - 14px - 2.35 Character Space
                        </p>
                        <span className="text-xs">AVG.DISTANCE</span>
                    </div>
                    <div className="">
                        <p className="text-accent py-2">
                            Nav Text - Barlow Condensed Regular - 16px - 2.7 Character Space
                        </p>
                        <span>EUROPA</span>
                    </div>

                    <div id="body-text" className="">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quis et accusantium saepe quod
                        perferendis, quam consectetur doloremque hic ipsam corporis optio consequatur veniam commodi
                        illum vel aspernatur minima quo. Enim error quae quisquam sequi quia asperiores expedita tenetur
                        voluptatibus, voluptatum sint libero assumenda omnis officiis! Molestias eligendi illum iusto
                        explicabo alias! Dolores necessitatibus exercitationem officiis aut aspernatur itaque ex?
                        Facilis ipsa impedit excepturi iste omnis, qui natus iusto soluta, dicta sed minima atque vel
                        adipisci ducimus obcaecati, sapiente assumenda perferendis? Facere blanditiis, pariatur
                        laboriosam aspernatur ut ab at laborum? Quas, corrupti dolor maxime sed architecto delectus.
                        Facilis harum consequuntur, perferendis adipisci deserunt quisquam quasi ex voluptatem.
                        Doloribus provident culpa, ipsum sunt rerum iusto itaque qui dolores illum consequuntur.
                        Quisquam.
                    </div>
                </div>
            </section>
        </div>
    );
}
