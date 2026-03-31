import Button from "./Button";

export default function Hero({
  srcImg,
  title,
  description,
  type = "primary",
  showButton = true,
  buttonText = "Solicitar Cotización",
  buttonTextSecond = "Ver Productos",
  onButtonClickSecond,
  onButtonClick,
  overlay = false,
  alt = "imagen de fondo del hero",
  textPosition = "left",
  size = "full", // 👈 corregido nombre
}) {
  const heroTypes = {
    primary: "min-h-[calc(100vh-5rem)]",
    secondary: "min-h-[330px] py-12",
    compact: "min-h-[200px] py-8",
  };

  const alignmentClasses = {
    left: "lg:justify-start",
    center: "lg:justify-center",
    right: "lg:justify-end",
  };

  const alignText = {
    right: "lg:text-right",
    center: "lg:text-center",
    left: "lg:text-left",
  };

  const sizeClasses = {
    full: "w-full",
    half: "lg:w-1/2 w-full",
    third: "lg:w-1/3 w-full",
  };

  const buttonAlignment = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  return (
    <section className={`relative overflow-hidden ${heroTypes[type]}`}>
      {/* Imagen de fondo */}
      <picture className="absolute inset-0 z-0">
        <source srcSet={srcImg?.mobile} media="(max-width: 880px)" />
        <source srcSet={srcImg?.desktop} media="(min-width: 881px)" />
        <img
          src={srcImg?.desktop || srcImg}
          alt={alt}
          className="w-full h-full object-cover object-top"
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      {/* Overlay */}
      {overlay && (
        <div
          className={`absolute inset-0 z-10 bg-gradient-to-b
            from-[rgba(23,44,72,0.6)]
            to-[rgba(26,46,74,0.7)]
            dark:from-[rgba(0,0,0,0.4)]
            dark:to-[rgba(0,0,0,0.7)]
            ${type === "secondary" ? "rounded-2xl" : ""}
          `}
        />
      )}

      {/* Contenido */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div
          className={`flex container mx-auto px-6 w-full ${alignmentClasses[textPosition]}`}
        >
          <div
            className={`flex flex-col text-center ${sizeClasses[size]} ${alignText[textPosition]}`}
          >
            <h1
              className={`text-white font-black leading-tight tracking-tight
                ${
                  type === "primary"
                    ? "text-3xl sm:text-4xl lg:text-5xl"
                    : "text-2xl sm:text-3xl lg:text-4xl"
                }`}
            >
              {title}
            </h1>

            {description && (
              <p
                className={`mt-6 text-gray-100
                  ${
                    type === "primary"
                      ? "text-lg sm:text-xl"
                      : "text-base sm:text-lg"
                  } ${textPosition === "center" ? "mx-auto" : ""}`}
              >
                {description}
              </p>
            )}

            {showButton && (
              <div
                className={`mt-8 flex gap-4 flex-wrap ${buttonAlignment[textPosition]}`}
              >
                <Button
                  type="primary"
                  variant="solid"
                  size="lg"
                  onClick={onButtonClick}
                >
                  {buttonText}
                </Button>

                <Button
                  className="text-white border-white hover:border-brand-primary hover:bg-brand-primary"
                  type="secondary"
                  variant="outline"
                  size="lg"
                  onClick={onButtonClickSecond}
                >
                  {buttonTextSecond}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
