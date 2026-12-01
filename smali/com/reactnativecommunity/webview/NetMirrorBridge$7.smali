.class Lcom/reactnativecommunity/webview/NetMirrorBridge$7;
.super Ljava/lang/Object;
.source "NetMirrorBridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/reactnativecommunity/webview/NetMirrorBridge;->openDownloads()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/reactnativecommunity/webview/NetMirrorBridge;


# direct methods
.method constructor <init>(Lcom/reactnativecommunity/webview/NetMirrorBridge;)V
    .locals 0

    iput-object p1, p0, Lcom/reactnativecommunity/webview/NetMirrorBridge$7;->this$0:Lcom/reactnativecommunity/webview/NetMirrorBridge;
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    :try_start_0
    new-instance v0, Landroid/content/Intent;
    const-string v1, "android.intent.action.VIEW_DOWNLOADS"
    invoke-direct {v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V
    const/high16 v1, 0x10000000
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;
    iget-object v1, p0, Lcom/reactnativecommunity/webview/NetMirrorBridge$7;->this$0:Lcom/reactnativecommunity/webview/NetMirrorBridge;
    invoke-static {v1}, Lcom/reactnativecommunity/webview/NetMirrorBridge;->-$$Nest$fgetmActivity(Lcom/reactnativecommunity/webview/NetMirrorBridge;)Landroid/app/Activity;
    move-result-object v1
    invoke-virtual {v1, v0}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    goto :return

    :catchall_0
    move-exception v0
    iget-object v0, p0, Lcom/reactnativecommunity/webview/NetMirrorBridge$7;->this$0:Lcom/reactnativecommunity/webview/NetMirrorBridge;
    const-string v1, "Unable to open Downloads"
    invoke-virtual {v0, v1}, Lcom/reactnativecommunity/webview/NetMirrorBridge;->showToast(Ljava/lang/String;)V

    :return
    return-void
.end method
