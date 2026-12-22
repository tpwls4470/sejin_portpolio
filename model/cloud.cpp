// Sculpt rounded glyphs as fields of condensed vapour. Bake transmittance, lighting and view depth.
#include <bits/stdc++.h>
using namespace std;
int W,H,D; float unit; bool bank;
float rand1(){return (float)rand()/RAND_MAX;}
float sat(float x){return fmax(0,fmin(x,1));}
float ler(float a,float b,float t){return a+t*(b-a);}
float sm(float f){return f*f*(3-2*f);}
float lut[128*128*128];
inline float nl(int x,int y,int z){return lut[(x&127)+((y&127)<<7)+((z&127)<<14)];}
float noise(float x,float y,float z){
 int a=floor(x),b=floor(y),c=floor(z); float u=sm(x-a),v=sm(y-b),w=sm(z-c);
 auto layer=[&](int k){return ler(ler(nl(a,b,k),nl(a+1,b,k),u),ler(nl(a,b+1,k),nl(a+1,b+1,k),u),v);};
 return ler(layer(c),layer(c+1),w);
}
struct Puff{float x,y,z,r;};
vector<Puff> puffs;
void puff(float x,float y,float z,float r){puffs.push_back({x*unit,y*unit,z*unit,r*unit});}
void dot(float x,float y,float r){
 puff(x,y,.01*(rand1()-.5),r);
 for(int i=0;i<9;i++){
 float a=rand1()*6.28,b=rand1()*3.14,rr=r*(.56+.24*rand1());
 puff(x+rr*cos(a)*sin(b),y+rr*sin(a)*sin(b),rr*cos(b),(.235+rand1()*.285)*r);}
}
void line(float x,float y,float xx,float yy,float r=.128){
 int m=ceil(hypot(xx-x,yy-y)/.07);
 for(int i=0;i<=m;i++)dot(ler(x,xx,float(i)/m),ler(y,yy,float(i)/m),r*(.875+.12*rand1()));
}
void O(float x){for(int i=0;i<32;i++)dot(x+.352+.242*cos(i*M_PI/16),.75+.366*sin(i*M_PI/16),.115);}
void P(float x){
 line(x+.13,.39,x+.13,1.11);line(x+.14,.39,x+.39,.39);line(x+.15,.82,x+.39,.82);
 for(int i=-7;i<=7;i++)dot(x+.389+.195*cos(i*M_PI/14),.605+.215*sin(i*M_PI/14),.112);}
void model(){
 if(bank){
 for(auto v:vector<Puff>{{0,.93,0,.67},{.52,1.28,.05,.56},{.98,1.57,.1,.56},{1.6,1.69,.0,.47},{2.11,1.79,0,.38},{2.6,1.84,0,.28},{.14,1.57,-.35,.53},{.65,1.67,-.31,.36}}){
 puff(v.x,v.y,v.z,v.r);
 for(int k=0;k<44;k++){float a=rand1()*6.28,b=rand1()*3.14;float x=v.x+v.r*.83*cos(a)*sin(b),y=v.y+v.r*.84*sin(a)*sin(b),z=v.z+v.r*.81*cos(b),r=v.r*(.18+.31*rand1());puff(x,y,z,r);
 for(int m=0;m<6;m++){float a=rand1()*6.28;puff(x+r*.84*cos(a),y+r*.84*sin(a),z-r*.27,r*(.25+.32*rand1()));}}
 }return;}
 P(.19);O(1.02); P(1.88);line(2.255,.81,2.549,1.13,.110);
 line(2.86,.39,3.41,.39);line(3.135,.41,3.135,1.11);
 line(3.81,.39,3.81,1.11);line(3.82,.39,4.25,.39);line(3.82,.757,4.18,.757,.112);
 O(4.53);line(5.55,.39,5.55,1.11);line(5.56,1.11,5.95,1.11);
 line(6.355,.39,6.355,1.11);O(6.66);
}
int main(int argc,char**argv){
 bank=argc>1;srand(bank?230:460);unit=bank?360:300;W=bank?1080:2268;H=bank?648:450;D=bank?232:94;
 for(auto &v:lut)v=rand1()-.5;
 model();int wh=W*H;
 vector<unsigned char> vol(wh*D,0),out(wh*4,0),depth(wh,0);
 float step=bank?4:1.7;float radius=bank?182:34;
 vector<vector<Puff>> lists((1+W/24)*(1+H/24));int nx=1+W/24;
 for(auto a:puffs)for(int y=0;y<=H/24;y++)for(int x=0;x<=W/24;x++)
 if(hypot(x*24+12-a.x,y*24+12-a.y)<a.r+radius*.62+18)lists[y*nx+x].push_back(a);
 #pragma omp parallel for schedule(dynamic)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
 auto &list=lists[y/24*nx+x/24];if(!list.size())continue;
 for(int z=0;z<D;z++){
 float zz=step*(z-D*.5),dist=-2000;
 for(auto a:list){float dx=x-a.x,dy=y-a.y,dz=zz-a.z; float ds=a.r-sqrt(dx*dx+dy*dy+dz*dz);float k=fmax(0.f,radius*.09f-fabs(ds-dist));dist=fmax(dist,ds)+k*k/(radius*.36f);}
 if(dist<-radius*.58)continue;
 float f=bank?.010:.046,v=0,w=bank?.55:.655;
 for(int o=0;o<6;o++){v+=w*noise(x*f,y*f,zz*f+36);w*=.58;f*=2.09;}
 float d=(dist/radius+v-.08);
 vol[z*wh+y*W+x]=255*sm(sat((d+.16)*2.85));
 }}
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
 float transp=1,l=0,dp=0;
 for(int z=0;z<D;z++){
 float rho=vol[z*wh+y*W+x]/255.f;if(!rho)continue;
 float m=0;
 for(float t=2;t<radius*2.75;t+=2+t*.136){
 int xx=x-t*.52,yy=y-t*.78,zi=z-t*.32/step;
 if(xx<0||yy<0||zi<0)break;
 m+=vol[zi*wh+yy*W+xx]*(2+t*.136)/255.f/radius;
 }
 float a=1-exp(-rho*step*9/radius);
 if(bank)m*=2.2;float light=.68*exp(-m*4.3)+.32*exp(-m*1.17);
 l+=transp*a*light;dp+=transp*a*sat(1.f-z/(float)D);transp*=1-a;
 if(transp<.002)break;
 }
 int i=x+y*W;
 l=pow(sat(l/(1.001-transp)*(bank?1.01:1.27)),bank?.89:.69);
 float c=bank?.57:.61;
 out[i*4]=255*sat(c+(1.057-c)*l);out[i*4+1]=255*sat(c+.103+(.954-c)*l);out[i*4+2]=255*sat(.963+.046*l);out[i*4+3]=255*sm(1-transp);
 depth[i]=255*dp;
 }
 ofstream("cloud.rgba",ios::binary).write((char*)out.data(),wh*4);
 ofstream("cloud.raw",ios::binary).write((char*)depth.data(),wh);
}
