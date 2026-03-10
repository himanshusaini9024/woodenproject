import React from 'react'

interface ShortContentProps {
    items?: {
        subtitle?: string
    }
}

export default function ShortContent({ }: ShortContentProps) {
    return (
        <section className="py-14 px-3 md:px-0">
            <div className="container-fluid">
                <div className="text-center mb-5 md:mb-14 pt-5 md:pt-0">
                    <h2 className="text-lg md:text-3xl font-redhatMedium md:font-redhatRegular tracking-wide text-secondarytext">
                        Design Ideas for Living Room
                    </h2>
                    {/* Uncomment if needed */}
                    <p className="text-sm md:text-font15 text-secondarytext md:mt-1 font-redhatRegular tracking-wide">
                        For Your Interior Design Needs
                    </p>
                    {/* {items?.subtitle && (
                        <TextExpand
                            content={items.subtitle}
                            isHtml={true}
                            hasSymbols={false}
                            className="text-secondary600 !text-font12 font-redhatRegular ml-0 md:text-left mx-auto md:ml-0 md:w-full"
                        />
                    )} */}
                </div>
            </div>
        </section>
    )
}
