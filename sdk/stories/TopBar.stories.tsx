import type {Meta} from '@storybook/react-vite';
import {useEffect,useRef} from 'react';
import {mountTopBar} from '../examples/top-bar';

function TopBarStory(){
  const ref = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const host = ref.current!;
    const cleanup = mountTopBar(host,'storybook-example');
    const preventNavigation = (event:Event) => event.preventDefault();
    host.addEventListener('submit',preventNavigation);
    return () => {cleanup(); host.removeEventListener('submit',preventNavigation);};
  },[]);
  return <div ref={ref} style={{padding:'1rem',minHeight:'15rem'}}/>;
}
export default {title:'Basic GUI/Product navigation',component:TopBarStory} satisfies Meta<typeof TopBarStory>;
export const AccountBar = {};
