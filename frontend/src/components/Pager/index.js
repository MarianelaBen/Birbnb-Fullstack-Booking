import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAlojamientosTotalPages } from '../../context/Alojamientos'

export const Pager = () => {
    const [searchparams, setSearchParam] = useSearchParams()
    const totalPages = useAlojamientosTotalPages()
    const currentPage = Number(searchparams.get('page') ?? '1')
    const prevPages = [currentPage - 3, currentPage - 2, currentPage - 1].filter(el => el >= 1)
    const nextPages = [currentPage + 1, currentPage + 2, currentPage + 3].filter(el => el <= (totalPages ?? 1))

    useEffect(() => {
        if (totalPages != null) {
            if ((totalPages - 1) < currentPage) {
                setSearchParam(prev => {
                    prev.set('page', String(totalPages))
                    return prev
                })
            }
        }
    }, [totalPages])

    function gotoPrevPage() {
        setSearchParam(prev => {
            prev.set('page', String(currentPage - 1))
            return prev
        })
    }

    function gotoNextPage() {
        setSearchParam(prev => {
            prev.set('page', String(currentPage + 1))
            return prev
        })
    }

    function gotoPage(pageNumber) {
        setSearchParam(prev => {
            prev.set('page', String(pageNumber))
            return prev
        })
    }

    return (
        <div style={{ color: 'var(--azulito)', display: 'flex', flexWrap: 'nowrap', gap: '8px', userSelect: 'none', justifyContent: 'center', width: '100%', margin: 'auto 0 0' }}>
            {currentPage > 1 && <div style={{ cursor: 'pointer' }} onClick={() => gotoPrevPage()}>{'<'}</div>}
            {prevPages.map(el => <div key={el} style={{ cursor: 'pointer' }} onClick={() => gotoPage(el)}>{el}</div>)}
            <div style={{ textDecoration: 'underline', fontWeight: 600 }}>{currentPage}</div>
            {nextPages.map(el => <div key={el} style={{ cursor: 'pointer' }} onClick={() => gotoPage(el)}>{el}</div>)}
            {currentPage < (totalPages ?? 1) && <div style={{ cursor: 'pointer' }} onClick={() => gotoNextPage()}>{'>'}</div>}
        </div>
    )
}
