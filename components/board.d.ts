export function mount<T>(host:HTMLElement,data:T,admin:boolean,save:(next:T,file?:File)=>Promise<void>,editor?:boolean):()=>void;
