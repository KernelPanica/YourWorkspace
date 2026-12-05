if (document.querySelector('.mermaid')) { mermaid.initialize({startOnLoad:false,securityLevel:'strict',maxEdges:5000,maxTextSize:200000}); mermaid.run().catch(error=>console.error(error)); }
