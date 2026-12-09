import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { set } from "lodash";
import { Alert as MDBAlert} from 'mdb-ui-kit';

const initialState = {
    addBankActivityLeaseDialog: false,
    addPartnerAdvanceActivityLeaseDialog: false,
    addWhatsappMessageDialog: false,
    agentDialog: false,
    alert: { color: "", icon: "", text: "" },
    alertt: { status: "", text: "" },
    callDialog: false,
    changePartnerDialog: false,
    columnHeaderDateDialog: false,
    columnHeaderInfoDialog: false,
    columnHeaderWarningDialog: false,
    committeeFormDialog: false,
    comprehensiveWarningNoticeDialog: false,
    contractPaymentDialog: false,
    deleteDialog: false,
    deleteDocumentDialog: false,
    dialog: false,
    exportDialog: false,
    finmaksTransactionNameDialog: false,
    idleWarningDialog: false,
    importDialog: false,
    importDocumentDialog: false,
    installmentDialog: false,
    leaseDialog: false,
    leaseNoteDialog: false,
    messageDialog: false,
    modal: false,
    notifications: [],
    openAlert: false,
    overdueDialog: false,
    partnerDialog: false,
    partnerNoteDialog: false,
    purchaseDocumentDialog: false,
    sendEmailDialog: false,
    sendSMSDialog: false,
    sendWhatsappMessageDialog: false,
    terminationWarningNoticeDialog: false,
    thirdPersonCustomerDialog: false,
    thirdPersonDialog: false,
    thirdPersonDocumentDialog: false,
    thirdPersonDocumentDetailDialog: false,
    thirdPersonFormDocumentDialog: false,
    thirdPersonFormDocumentDetailDialog: false,
    thirdPersonPaymentDetailDialog: false,
    thirdPersonStatusDialog: false,
    tradeTransactionDialog: false,
    tradeTransactionForCustomerDialog: false,
    trialBalanceTransactionDialog: false,
    unreadNotifications: 0,
    userDialog: false,
    warningNoticeDialog: false,
}

export const fetchNotifications = createAsyncThunk('notifications/fetchNotifications', async () => {
    const response = await axios.get(`/notifications/api/notifications`, {withCredentials: true});
    return response.data;
});

export const changeNotifications = createAsyncThunk('notifications/changeNotifications', async () => {
    const response = await axios.put(`/notifications/api/notifications/`,
        {   
            id: 0,
            is_read: true
        },
        {withCredentials: true}
    );
    return response.data;
});

export const readNotifications = createAsyncThunk('notifications/readNotifications', async () => {
    const response = await axios.post(`/notifications/read_notification/`,{withCredentials: true});
    return response.data;
});

const notificationSlice = createSlice({
    name:"notification",
    initialState,
    reducers:{
        setAlert: (state,action) => {
            state.alertt = {status:action.payload.status || "",text:action.payload.text || ""}
            state.openAlert = true;
        },
        setOpenAlert: (state,action) => {
            state.openAlert = action.payload;
        },
        clearAlert: (state,action) => {
            state.alert = "";
        },
        setDialog: (state,action) => {
            state.dialog = action.payload;
        },
        setAgentDialog: (state,action) => {
            state.agentDialog = action.payload;
        },
        setDeleteDialog: (state,action) => {
            state.deleteDialog = action.payload;
        },
        setImportDialog: (state,action) => {
            state.importDialog = action.payload;
        },
        setExportDialog: (state,action) => {
            state.exportDialog = action.payload;
        },
        setUserDialog: (state,action) => {
            state.userDialog = action.payload;
        },
        setPartnerDialog: (state,action) => {
            state.partnerDialog = action.payload;
        },
        setInstallmentDialog: (state,action) => {
            state.installmentDialog = action.payload;
        },
        setLeaseDialog: (state,action) => {
            state.leaseDialog = action.payload;
        },
        setOverdueDialog: (state,action) => {
            state.overdueDialog = action.payload;
        },
        setAddBankActivityLeaseDialog: (state,action) => {
            state.addBankActivityLeaseDialog = action.payload;
        },
        setAddPartnerAdvanceActivityLeaseDialog: (state,action) => {
            state.addPartnerAdvanceActivityLeaseDialog = action.payload;
        },
        setCallDialog: (state,action) => {
            state.callDialog = action.payload;
        },
        setMessageDialog: (state,action) => {
            state.messageDialog = action.payload;
        },
        setSendSMSDialog: (state,action) => {
            state.sendSMSDialog = action.payload;
        },
        setSendEmailDialog: (state,action) => {
            state.sendEmailDialog = action.payload;
        },
        setPartnerNoteDialog: (state,action) => {
            state.partnerNoteDialog = action.payload;
        },
        setLeaseNoteDialog: (state,action) => {
            state.leaseNoteDialog = action.payload;
        },
        setContractPaymentDialog: (state,action) => {
            state.contractPaymentDialog = action.payload;
        },
        setTradeTransactionDialog: (state,action) => {
            state.tradeTransactionDialog = action.payload;
        },
        setTradeTransactionForCustomerDialog: (state,action) => {
            state.tradeTransactionForCustomerDialog = action.payload;
        },
        setWarningNoticeDialog: (state,action) => {
            state.warningNoticeDialog = action.payload;
        },
        setComprehensiveWarningNoticeDialog: (state,action) => {
            state.comprehensiveWarningNoticeDialog = action.payload;
        },
        setTerminationWarningNoticeDialog: (state,action) => {
            state.terminationWarningNoticeDialog = action.payload;
        },
        setCommitteeFormDialog: (state,action) => {
            state.committeeFormDialog = action.payload;
        },
        setPurchaseDocumentDialog: (state,action) => {
            state.purchaseDocumentDialog = action.payload;
        },
        setThirdPersonStatusDialog: (state,action) => {
            state.thirdPersonStatusDialog = action.payload;
        },
        setThirdPersonCustomerDialog: (state,action) => {
            state.thirdPersonCustomerDialog = action.payload;
        },
        setThirdPersonDocumentDialog: (state,action) => {
            state.thirdPersonDocumentDialog = action.payload;
        },
        setThirdPersonDocumentDetailDialog: (state,action) => {
            state.thirdPersonDocumentDetailDialog = action.payload;
        },
        setThirdPersonFormDocumentDialog: (state,action) => {
            state.thirdPersonFormDocumentDialog = action.payload;
        },
        setThirdPersonFormDocumentDetailDialog: (state,action) => {
            state.thirdPersonFormDocumentDetailDialog = action.payload;
        },
        setThirdPersonPaymentDetailDialog: (state,action) => {
            state.thirdPersonPaymentDetailDialog = action.payload;
        },
        setThirdPersonDialog: (state,action) => {
            state.thirdPersonDialog = action.payload;
        },
        setTrialBalanceTransactionDialog: (state,action) => {
            state.trialBalanceTransactionDialog = action.payload;
        },
        setFinmaksTransactionNameDialog: (state,action) => {
            state.finmaksTransactionNameDialog = action.payload;
        },
        setChangePartnerDialog: (state,action) => {
            state.changePartnerDialog = action.payload;
        },
        setColumnHeaderWarningDialog: (state,action) => {
            state.columnHeaderWarningDialog = action.payload;
        },
        setColumnHeaderInfoDialog: (state,action) => {
            state.columnHeaderInfoDialog = action.payload;
        },
        setColumnHeaderDateDialog: (state,action) => {
            state.columnHeaderDateDialog = action.payload;
        },
        setImportDocumentDialog: (state,action) => {
            state.importDocumentDialog = action.payload;
        },
        setDeleteDocumentDialog: (state,action) => {
            state.deleteDocumentDialog = action.payload;
        },
        setModal: (state,action) => {
            state.modal = action.payload;
        },
        send_notification: (state,action) => {

            
        },
        setUnreadNotifications: (state,action) => {
            state.unreadNotifications = action.payload;
        },
        setAddWhatsappMessageDialog: (state,action) => {
            state.addWhatsappMessageDialog = action.payload;
        },
        setSendWhatsappMessageDialog: (state,action) => {
            state.sendWhatsappMessageDialog = action.payload;
        },
        setIdleWarningDialog: (state,action) => {
            state.idleWarningDialog = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            //fetch websocket
            .addCase(fetchNotifications.pending, (state) => {

            })
            .addCase(fetchNotifications.fulfilled, (state,action) => {
                state.notifications = action.payload;
                state.unreadNotifications = action.payload.filter(item => !item.is_read).length;
            })
            .addCase(fetchNotifications.rejected, (state,action) => {
                
            })
    }
  
})

export const {
    setAlert,
    setOpenAlert,
    clearAler,
    setDialog,
    setAgentDialog,
    setDeleteDialog,
    setImportDialog,
    setExportDialog,
    setModal,
    send_notification,
    setUnreadNotifications,
    setUserDialog,
    setPartnerDialog,
    setInstallmentDialog,
    setLeaseDialog,
    setOverdueDialog,
    setAddBankActivityLeaseDialog,
    setAddPartnerAdvanceActivityLeaseDialog,
    setCallDialog,
    setMessageDialog,
    setSendSMSDialog,
    setPartnerNoteDialog,
    setContractPaymentDialog,
    setSendEmailDialog,
    setTradeTransactionDialog,
    setWarningNoticeDialog,
    setComprehensiveWarningNoticeDialog,
    setTerminationWarningNoticeDialog,
    setCommitteeFormDialog,
    setPurchaseDocumentDialog,
    setThirdPersonStatusDialog,
    setThirdPersonCustomerDialog,
    setThirdPersonDocumentDialog,
    setThirdPersonDocumentDetailDialog,
    setThirdPersonFormDocumentDialog,
    setThirdPersonFormDocumentDetailDialog,
    setThirdPersonPaymentDetailDialog,
    setThirdPersonDialog,
    setTrialBalanceTransactionDialog,
    setFinmaksTransactionNameDialog,
    setChangePartnerDialog,
    setLeaseNoteDialog,
    setColumnHeaderWarningDialog,
    setColumnHeaderInfoDialog,
    setColumnHeaderDateDialog,
    setImportDocumentDialog,
    setDeleteDocumentDialog,
    setTradeTransactionForCustomerDialog,
    setAddWhatsappMessageDialog,
    setSendWhatsappMessageDialog,
    setIdleWarningDialog

} = notificationSlice.actions;
export default notificationSlice.reducer;