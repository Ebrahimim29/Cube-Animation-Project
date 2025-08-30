        function changeAnimation(animation, duration) {
            const cube = document.querySelector('.cube');
            
            // حذف انیمیشن‌های قبلی
            cube.style.animation = 'none';
            
            // ایجاد انیمیشن جدید
            setTimeout(() => {
                if(animation === 'rotateX') {
                    cube.style.animation = `rotateX ${duration}s infinite linear`;
                } else if(animation === 'rotateY') {
                    cube.style.animation = `rotateY ${duration}s infinite linear`;
                } else {
                    cube.style.animation = `rotate ${duration}s infinite linear`;
                }
            }, 10);
            
            // تعریف انیمیشن‌های جدید در صورت نیاز
            const styleSheet = document.styleSheets[0];
            
            try {
                styleSheet.insertRule(`
                    @keyframes rotateX {
                        from { transform: translateZ(-100px) rotateX(0) rotateY(0); }
                        to { transform: translateZ(-100px) rotateX(360deg) rotateY(0); }
                    }
                `, styleSheet.cssRules.length);
                
                styleSheet.insertRule(`
                    @keyframes rotateY {
                        from { transform: translateZ(-100px) rotateX(0) rotateY(0); }
                        to { transform: translateZ(-100px) rotateX(0) rotateY(360deg); }
                    }
                `, styleSheet.cssRules.length);
            } catch(e) {
                console.log('انیمیشن از قبل وجود دارد');
            }
        }

              