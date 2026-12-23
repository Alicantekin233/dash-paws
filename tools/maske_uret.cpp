#include <cstdio>
#include <cstdlib>
#include <vector>
#include <queue>
#include <cmath>
using namespace std;
// giriş: n, m; n*(lab3 nor3) float; kenarlar m*(i,j,float d); tohum n int8 -> etiket
int main(int c,char**v){FILE*f=fopen(v[1],"rb");int n,m;if(fread(&n,4,1,f)!=1||fread(&m,4,1,f)!=1)return 1;vector<float>F(n*6);vector<int>E(m*2);vector<float>D(m);vector<signed char>S(n);size_t r=fread(F.data(),4,n*6,f);r+=fread(E.data(),4,m*2,f);r+=fread(D.data(),4,m,f);r+=fread(S.data(),1,n,f);fclose(f);
vector<int>h(n+1,0);for(int e:E)h[e+1]++;for(int i=0;i<n;i++)h[i+1]+=h[i];vector<int>A(m*2),p(h.begin(),h.end()-1);vector<float>W(m*2);
for(int k=0;k<m;k++){int i=E[2*k],j=E[2*k+1];float dc=0,dn=0;for(int q=0;q<3;q++){float a=F[i*6+q]-F[j*6+q];dc+=a*a;dn+=F[i*6+3+q]*F[j*6+3+q];}dc=sqrtf(dc);float w=D[k]*6.f+powf(dc/9.f,2.f)+.35f*max(0.f,1.f-dn);A[p[i]]=j;W[p[i]++]=w;A[p[j]]=i;W[p[j]++]=w;}
vector<float>C(n,1e30f);typedef pair<float,int>P;priority_queue<P,vector<P>,greater<P>>Q;for(int i=0;i<n;i++)if(S[i]>=0){C[i]=0;Q.push({0,i});}
while(!Q.empty()){auto[d,i]=Q.top();Q.pop();if(d>C[i])continue;for(int k=h[i];k<h[i+1];k++){int j=A[k];float q=d+W[k];if(q<C[j]){C[j]=q;S[j]=S[i];Q.push({q,j});}}}
f=fopen(v[2],"wb");fwrite(S.data(),1,n,f);fclose(f);}
