import * as React from 'react'
import { TextBlock } from './tile-card'

interface NewGraphAreaProps {
    blocks: TextBlock[]
    activeBlockGraphId: string
    onGraphClose: () => void
}

export function NewGraphArea ({
    blocks,
    activeBlockGraphId,
    onGraphClose
}: NewGraphAreaProps) {
    return(
        <div className='w-full h-full justify-between items-center'>
            <span>Is this the graph????</span>
            <button className='cursor-pointer bg-blue-400 hover:bg-blue-600 border border-blue-800 rounded-lg' onClick={onGraphClose}> Close it </button>
        </div>
        
    )
}