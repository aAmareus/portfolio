
import { useEffect, useRef } from "react";

const AsciiBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let animationId;
        let columns = [];
        let width = 0;
        let height = 0;

        const fontSize = 15;
        const characters = "01{}[]<>/\\|;:+=-*#%";

        // Cambia este color según tu fondo
        const color = "10, 10, 10";

        const resize = () => {
            const rect = canvas.getBoundingClientRect();

            width = rect.width;
            height = rect.height;

            const dpr = window.devicePixelRatio || 1;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const totalColumns = Math.ceil(width / fontSize);

            columns = Array.from(
                { length: totalColumns },
                (_, i) => ({
                    x: i * fontSize,
                    y: Math.random() * -height,
                    speed: 0.25 + Math.random() * 0.45,
                    length: 3 + Math.floor(Math.random() * 8),
                })
            );
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            ctx.font = `${fontSize}px monospace`;
            ctx.textAlign = "center";

            columns.forEach((column) => {
                for (let i = 0; i < column.length; i++) {
                    const opacity = (1 - i / column.length) * 0.5;

                    const char = characters[
                        Math.floor(Math.random() * characters.length)
                    ];

                    ctx.fillStyle = `rgba(${color}, ${opacity})`;

                    ctx.fillText(
                        char,
                        column.x,
                        column.y - i * fontSize
                    );
                }

                column.y += column.speed;

                if (column.y - column.length * fontSize > height) {
                    column.y = -Math.random() * 200;
                    column.speed = 0.25 + Math.random() * 0.45;
                }
            });

            animationId = requestAnimationFrame(draw);
        };

        resize();
        draw();

        window.addEventListener("resize", resize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
        />
    );
};

export default AsciiBackground;
