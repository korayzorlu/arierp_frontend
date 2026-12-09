import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setAlert, setMessageDialog, setSendSMSDialog, setThirdPersonFormDocumentDetailDialog, setThirdPersonStatusDialog } from 'store/slices/notificationSlice';
import { Button, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid, Stack, TextField, Typography } from '@mui/material';
import MUIDialog from '@mui/material/Dialog';
import SmsIcon from '@mui/icons-material/Sms';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { sendSMS, setSMSsLoading } from 'store/slices/communication/smsSlice';
import SendIcon from '@mui/icons-material/Send';
import { fetchThirdPersons, setThirdPersonsLoading, updateThirdPersonStatus } from 'store/slices/compliance/thirdPersonSlice';
import RuleIcon from '@mui/icons-material/Rule';
import CheckIcon from '@mui/icons-material/Check';
import DoDisturbAltIcon from '@mui/icons-material/DoDisturbAlt';
import DownloadingIcon from '@mui/icons-material/Downloading';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import VissuallyHiddenInput from 'component/input/VissuallyHiddenInput';
import axios from 'axios';
import { AttachFileRoundedIcon, VisibilityIcon } from 'icons';
import { useNavigate } from 'react-router-dom';

function ThirdPersonFormDocumentDetailDialog({...props}) {
    const {dark} = useSelector((store) => store.auth);
    const {activeCompany} = useSelector((store) => store.organization);
    const {thirdPersonFormDocumentDetailDialog} = useSelector((store) => store.notification);
    const {partnerInformation} = useSelector((store) => store.partner);
    const {smss,smssCount,smssParams,smssLoading} = useSelector((store) => store.sms);
    const {thirdPersonsParams} = useSelector((store) => store.thirdPerson);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedFileText, setSelectedFileText] = useState(null);

    const handleClose = () => {
        dispatch(setThirdPersonFormDocumentDetailDialog(false));
    };


    return (
        <MUIDialog
        open={thirdPersonFormDocumentDetailDialog}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        elevation={3}
        variant="outlined"
        maxWidth="xs"
        fullWidth
        >
            <DialogTitle id="alert-dialog-title">
                <VisibilityIcon/> Form Detayı
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    <Stack spacing={2}>
                        <Typography color='primary'>
                            Dosya
                        </Typography>
                        <Button
                        variant='contained'
                        color={dark ? "mars" : "mars"}
                        endIcon={<AttachFileRoundedIcon />}
                        size='small'
                        onClick={() => {window.open(process.env.REACT_APP_BACKEND_URL + props.row?.third_person_form_documents?.[0]?.url, '_blank', 'noopener,noreferrer')}}
                        sx={{ minWidth: 0 }}
                        title={props.row?.third_person_documents?.[0]?.label || "Dosya"}
                        >
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
                                {props.row?.third_person_documents?.[0]?.label || "Dosya"}
                            </span>
                        </Button>
                        <Typography color='primary'>
                            Yükleme Tarihi
                        </Typography>
                        <Typography>
                            {props.row?.third_person_documents?.[0]?.date || ""}
                        </Typography>
                        <Typography color='primary'>
                            Yükleyen Kullanıcı
                        </Typography>
                        <Typography>
                            {props.row?.third_person_documents?.[0]?.user || ""}
                        </Typography>
                    </Stack>
                    
                </DialogContentText>
            </DialogContent>
            <DialogActions className=''>
                <Button variant="text" color="neutral" onClick={handleClose}>Kapat</Button>
            </DialogActions>
            
        </MUIDialog>
    )
}

export default ThirdPersonFormDocumentDetailDialog
