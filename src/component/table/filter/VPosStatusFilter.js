import React, { useState } from 'react'
import SelectHeaderFilter from '../SelectHeaderFilter'

function VPosStatusFilter(params) {
    const [status, setStatus] = useState("all")

    return (
        <SelectHeaderFilter
        {...params}
        label="Seç"
        externalValue="all"
        isServer
        options={[
            { value: 'all', label: 'Tümü' },
            { value: 'pending', label: 'Beklemede' },
            { value: 'sending', label: 'Gönderiliyor' },
            { value: 'sent', label: 'Leaseflex\'e gönderildi' },
            { value: 'rejected', label: 'Leaseflex reddetti' },
            { value: 'invalid', label: 'Veri hatası (gönderilmedi)' },
            { value: 'unknown', label: 'Belirsiz - mutabakat gerekli' }
        ]}
        />
    )
}

export default VPosStatusFilter
