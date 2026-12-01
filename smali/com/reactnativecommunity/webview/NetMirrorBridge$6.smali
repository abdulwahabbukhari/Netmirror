.class Lcom/reactnativecommunity/webview/NetMirrorBridge$6;
.super Ljava/lang/Object;
.source "NetMirrorBridge.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/reactnativecommunity/webview/NetMirrorBridge;->hideBootSplash()V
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

    iput-object p1, p0, Lcom/reactnativecommunity/webview/NetMirrorBridge$6;->this$0:Lcom/reactnativecommunity/webview/NetMirrorBridge;
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    return-void
.end method


# virtual methods
.method public run()V
    .locals 0

    invoke-static {}, Lcom/reactnativecommunity/webview/UIEnhancer;->hideBootSplashNow()V
    return-void
.end method
