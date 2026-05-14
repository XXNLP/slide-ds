import{q as g}from"./modules/unplugin-icons-DN8RKYIL.js";import{V as x,R as y,j as w,b as $,o as k,w as p,g as n,e as u,E as s,v as R,x as j,A as m}from"./modules/vue-QRoarLkC.js";import{u as c,f as N}from"./slidev/context-CQ9LeB6q.js";import{I as _}from"./slidev/default-O10KRWu1.js";import"./index-DgD5YKbd.js";import"./modules/shiki-CUfvGOL1.js";const b={__name:"Latex",setup(f){c();const r=(o,a,e={})=>new Promise((i,d)=>{const t=document.createElement(o);t.onload=i,t.onerror=d,Object.keys(e).forEach(l=>{t.setAttribute(l,e[l])}),o==="link"?(t.rel="stylesheet",t.href=a):o==="script"&&(t.src=a),document.head.appendChild(t)});return x(async()=>{await r("link","https://cdn.jsdelivr.net/npm/pseudocode@2.4.1/build/pseudocode.min.css"),await r("script","https://cdn.jsdelivr.net/npm/pseudocode@2.4.1/build/pseudocode.min.js"),await r("script","https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.7/katex.min.js",{integrity:"sha512-EKW5YvKU3hpyyOcN6jQnAxO/L8gts+YdYV6Yymtl8pk9YlYFtqJgihORuRoBXK8/cOIlappdU6Ms8KdK6yBCgA==",crossorigin:"anonymous",referrerpolicy:"no-referrer"})}),y(()=>{window.pseudocode&&window.pseudocode.renderClass("pseudocode",{lineNumber:!0})}),(o,a)=>w(o.$slots,"default")}},K={__name:"week0.md__slidev_7",setup(f){const{$clicksContext:r,$frontmatter:o}=c();return r.setup(),(a,e)=>{const i=b,d=g;return k(),$(_,R(j(m(N)(m(o),6))),{default:p(()=>[e[9]||(e[9]=n("h1",null,"Pseudo Code",-1)),u(i,null,{default:p(()=>[...e[0]||(e[0]=[n("pre",{class:"pseudocode"},`\\begin{algorithm}
  \\caption{indexOf(arr, target)}
  \\begin{algorithmic}
\\FOR{$i = 0$ to $arr.size - 1$}
      \\IF{$arr[i] == target$}
        \\RETURN $i$
      \\ENDIF
\\ENDFOR
\\RETURN $-1$
  \\end{algorithmic}
\\end{algorithm}
`,-1)])]),_:1}),n("p",null,[e[1]||(e[1]=s("Note that there is no standard for pseudo code, so you can use any format you like (",-1)),e[2]||(e[2]=n("code",null,"algorithmic",-1)),e[3]||(e[3]=s(" and ",-1)),e[4]||(e[4]=n("code",null,"algorithm2e",-1)),e[5]||(e[5]=s(" in ",-1)),e[6]||(e[6]=n("a",{href:"https://www.overleaf.com/learn/latex/Algorithms",target:"_blank"},"Latex",-1)),e[7]||(e[7]=s()),u(d,{class:"text-red-400"}),e[8]||(e[8]=s(" are recommended).",-1))])]),_:1},16)}}};export{K as default};
