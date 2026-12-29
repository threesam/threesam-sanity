import S from '@sanity/desk-tool/structure-builder'

import { MdMusicNote } from 'react-icons/md'

export default S.listItem()
  .title('Songs')
  .schemaType('song')
  .child(
    S.documentTypeList('song').title('Songs')
  )
  .icon(MdMusicNote)