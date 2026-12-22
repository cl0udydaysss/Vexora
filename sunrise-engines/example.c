#include <windows.h>
#include <stdio.h>
#include <stdlib.h>
#define W 480
#define H 360
static int px=200,bx=100,by=180,vx=3,vy=-3,score,lives=3,left,br[40],over;static HBITMAP bm;static HDC mem;
static void reset(void){for(int i=0;i<40;i++)br[i]=1;left=40;score=0;lives=3;over=0;bx=240;by=220;vx=3;vy=-3;}
static void step(void){if(GetAsyncKeyState(VK_LEFT)&0x8000)px-=6;if(GetAsyncKeyState(VK_RIGHT)&0x8000)px+=6;if(px<0)px=0;if(px>W-80)px=W-80;if(over)return;bx+=vx;by+=vy;if(bx<6||bx>W-6)vx=-vx;if(by<36)vy=-vy;
if(by>H-28&&by<H-16&&bx>px-4&&bx<px+84&&vy>0){vy=-vy;vx=(bx-px-40)/8;if(!vx)vx=1;}if(by>H+10){if(--lives<=0)over=1;bx=240;by=220;vx=3;vy=-3;}
int c=bx/48,r=(by-50)/18;if(by>=50&&r<4&&c>=0&&c<10&&br[r*10+c]){br[r*10+c]=0;vy=-vy;score+=10;if(!--left)over=2;}}
static void draw(HDC d){RECT r={0,0,W,H};HBRUSH b=CreateSolidBrush(RGB(38,20,48));FillRect(d,&r,b);DeleteObject(b);COLORREF cl[4]={RGB(255,212,94),RGB(255,155,80),RGB(238,90,42),RGB(200,50,110)};
for(int i=0;i<40;i++)if(br[i]){RECT q={(i%10)*48+2,50+(i/10)*18+2,(i%10)*48+46,50+(i/10)*18+16};b=CreateSolidBrush(cl[i/10]);FillRect(d,&q,b);DeleteObject(b);}
RECT p={px,H-22,px+80,H-12};b=CreateSolidBrush(RGB(98,189,245));FillRect(d,&p,b);DeleteObject(b);b=CreateSolidBrush(RGB(255,255,255));HGDIOBJ o=SelectObject(d,b);Ellipse(d,bx-6,by-6,bx+6,by+6);SelectObject(d,o);DeleteObject(b);
SetBkMode(d,TRANSPARENT);SetTextColor(d,RGB(255,255,255));char s[80];sprintf(s,"Score %d    Lives %d",score,lives);TextOutA(d,10,10,s,lstrlenA(s));if(over){lstrcpyA(s,over==2?"You win! Press Space":"Game over. Press Space");r.top=180;DrawTextA(d,s,-1,&r,DT_CENTER);}}
LRESULT CALLBACK P(HWND h,UINT m,WPARAM w,LPARAM l){switch(m){case WM_CREATE:{HDC d=GetDC(h);mem=CreateCompatibleDC(d);bm=CreateCompatibleBitmap(d,W,H);SelectObject(mem,bm);ReleaseDC(h,d);reset();SetTimer(h,1,16,0);return 0;}
case WM_TIMER:step();InvalidateRect(h,0,FALSE);return 0;case WM_ERASEBKGND:return 1;case WM_MOUSEMOVE:px=(short)LOWORD(l)-40;return 0;case WM_KEYDOWN:if(w==VK_SPACE&&over)reset();return 0;case WM_PAINT:{PAINTSTRUCT p;HDC d=BeginPaint(h,&p);draw(mem);BitBlt(d,0,0,W,H,mem,0,0,SRCCOPY);EndPaint(h,&p);return 0;}case WM_DESTROY:PostQuitMessage(0);return 0;}return DefWindowProcA(h,m,w,l);}
int WINAPI WinMain(HINSTANCE i,HINSTANCE pi,LPSTR c,int s){WNDCLASSA w={0};w.lpfnWndProc=P;w.hInstance=i;w.lpszClassName="SunBricks";w.hCursor=LoadCursor(0,IDC_ARROW);RegisterClassA(&w);RECT r={0,0,W,H};AdjustWindowRect(&r,WS_OVERLAPPEDWINDOW,0);HWND h=CreateWindowA("SunBricks","Sun Bricks",WS_OVERLAPPEDWINDOW,80,30,r.right-r.left,r.bottom-r.top,0,0,i,0);ShowWindow(h,s);MSG m;while(GetMessageA(&m,0,0,0)>0){TranslateMessage(&m);DispatchMessageA(&m);}return 0;}
