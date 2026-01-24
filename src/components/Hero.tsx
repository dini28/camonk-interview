export default function Hero() {
    return (
        <section className="bg-gradient-to-b from-gray-50 to-white py-24">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <span className="inline-block mb-4 text-lg tracking-wide text-emerald-600 uppercase">
                    <span
                        style={{ fontFamily: 'Monoton' }}>
                        CA
                    </span> Monk Blog
                </span>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                    Insights on Taxation, Audit, and Compliance
                </h1>

                <p className="text-lg md:text-xl text-gray-600 mb-10">
                    Expert articles on income tax, GST, auditing standards, financial planning,
                    and regulatory updates to help individuals and businesses stay compliant.
                </p>
            </div>
        </section>

    );
}