import * as Pagination from "./ui/pagination";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { useLanguage } from "../js/context/language-context";

export function Paginate({ page, maxPages, setPage }: {
  page: number
  maxPages: number
  setPage: React.Dispatch<React.SetStateAction<number>>
}) {
  const {makelanguage, language, setlanguage} = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string ;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };
  if (page === 1) {
    return (
      <Pagination.Pagination>
        <Pagination.PaginationContent>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink isActive={true} onClick={()=>setPage(page)}>
              {page}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage((page+1<maxPages? page+1:maxPages))}>
              {page+1}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationEllipsis onClick={()=>{setPage(page+2<maxPages? page+2:maxPages)}}>
            </Pagination.PaginationEllipsis>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage(maxPages)}>
              {language === 'english'? <ChevronRightIcon />: <ChevronLeftIcon />}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
        </Pagination.PaginationContent>
      </Pagination.Pagination>
    );
  }
  else if (page === maxPages) {
    return (
      <Pagination.Pagination>
        <Pagination.PaginationContent>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage(1)}>
              {language === 'english'? <ChevronLeftIcon />: <ChevronRightIcon />}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationEllipsis onClick={()=>{setPage((page-2>0? page-2 : 1))}}>
            </Pagination.PaginationEllipsis>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage((page-1>1 ? page-1 : 1))}>
              {page-1}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink isActive={true} onClick={()=>setPage(page)}>
              {page}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
        </Pagination.PaginationContent>
      </Pagination.Pagination>
    );
  }
  else {
    return (
      <Pagination.Pagination>
        <Pagination.PaginationContent>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage(1)}>
              {language === 'english'? <ChevronLeftIcon />: <ChevronRightIcon />}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationEllipsis onClick={()=>{setPage((page-2>0? page-2 : 1))}}>
            </Pagination.PaginationEllipsis>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage((page-1>1 ? page-1 : 1))}>
              {page-1}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink isActive={true} onClick={()=>setPage(page)}>
              {page}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage((page+1<maxPages? page+1:maxPages))}>
              {page+1}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationEllipsis onClick={()=>{setPage(page+2<maxPages? page+2:maxPages)}}>
            </Pagination.PaginationEllipsis>
          </Pagination.PaginationItem>
          <Pagination.PaginationItem>
            <Pagination.PaginationLink onClick={()=>setPage(maxPages)}>
              {language === 'english'? <ChevronRightIcon />: <ChevronLeftIcon />}
            </Pagination.PaginationLink>
          </Pagination.PaginationItem>
        </Pagination.PaginationContent>
      </Pagination.Pagination>
    );
  }
}